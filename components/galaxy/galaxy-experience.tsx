"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import * as THREE from "three";
import { profile } from "@/data/profile";
import { SOCIALS } from "@/components/socials";
import { GalaxyContact } from "@/components/galaxy/galaxy-contact";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

/** The systems orbiting the galaxy — each dive routes to a real page. */
const OPTIONS: { label: string; sub: string; route: string }[] = [
  { label: "About", sub: "who i am", route: "/about" },
  { label: "Experience", sub: "where i've worked", route: "/experience" },
  { label: "Projects", sub: "selected work", route: "/projects" },
  { label: "Research", sub: "the science", route: "/research" },
  { label: "Blog", sub: "notes & posts", route: "/blog" },
];

/** Contact isn't a star or a page: it lives on the galaxy's top-down overview. */
const CONTACT = "/contact";

export function GalaxyExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const canvas = root.querySelector("canvas") as HTMLCanvasElement;
    const flash = root.querySelector(".gx-flash") as HTMLElement;
    if (!canvas || !flash) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile =
      window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
    const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
    const timers: ReturnType<typeof setTimeout>[] = [];
    let W = window.innerWidth;
    let H = window.innerHeight;

    // No WebGL at all (very old GPU, or disabled): keep the site fully usable
    // with a painted galaxy glow, the hero and the contact view; nav links
    // open sections directly instead of diving.
    const startWithoutWebGL = () => {
      root.dataset.quality = "none";
      canvas.style.display = "none";
      root.style.background =
        "radial-gradient(ellipse 60% 32% at 50% 74%, rgba(255,214,170,0.32), rgba(106,92,255,0.16) 45%, transparent 75%), #03040a";
      const set = (s: string) => (root.dataset.state = s);
      let enter: string | null = null;
      try {
        enter = sessionStorage.getItem("galaxyEnter");
        sessionStorage.removeItem("galaxyEnter");
      } catch {
        /* ignore */
      }
      const hash = window.location.hash === "#contact";
      if (hash) history.replaceState(history.state, "", window.location.pathname);
      set(enter === "overview" || enter?.startsWith("emerge:") || hash ? "overview" : "intro");
      const onDive = (ev: Event) => {
        const route = (ev as CustomEvent).detail?.route as string | undefined;
        if (route === CONTACT) set("overview");
        else if (route) routerRef.current.push(route);
      };
      const onBack = () => set("intro");
      const onWheel = (e: WheelEvent) => {
        const sc = (e.target as HTMLElement | null)?.closest?.(".gx-scroll") as HTMLElement | null;
        if (sc && (e.deltaY < 0 ? sc.scrollTop > 0 : sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1)) return;
        set(e.deltaY > 0 ? "overview" : "intro");
      };
      window.addEventListener("galaxy-dive", onDive);
      window.addEventListener("galaxy-nav", onBack);
      window.addEventListener("wheel", onWheel, { passive: true });
      return () => {
        window.removeEventListener("galaxy-dive", onDive);
        window.removeEventListener("galaxy-nav", onBack);
        window.removeEventListener("wheel", onWheel);
      };
    };

    // ---- adaptive quality ---------------------------------------------------
    // Three tiers. We start from a guess based on the device, then an FPS
    // watchdog (in animate) steps down a tier whenever the galaxy can't hold
    // ~40 fps, so slow laptops stay smooth and fast ones keep the full look.
    const TIERS = [
      { name: "high", stars: 24000, bg: 1800, size: 0.09, bloom: true, dpr: 2, halfRate: false },
      { name: "medium", stars: 10000, bg: 1000, size: 0.12, bloom: false, dpr: 1.5, halfRate: false },
      { name: "low", stars: 5000, bg: 500, size: 0.15, bloom: false, dpr: 1, halfRate: true },
    ];
    // ?quality=high|medium|low pins a tier (watchdog off); ?quality=none tests the no-WebGL view
    const forcedName = new URLSearchParams(window.location.search).get("quality");
    const forcedIdx = TIERS.findIndex((t) => t.name === forcedName);
    const guessTier = () => {
      const cores = navigator.hardwareConcurrency || 4;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      if (cores <= 2 || mem <= 2) return 2; // clearly weak machine
      if (isMobile || (cores <= 4 && mem <= 4)) return 1; // phones never get bloom
      return 0; // optimistic; the watchdog corrects it if needed
    };
    let tierIdx = forcedIdx >= 0 ? forcedIdx : guessTier();
    if (forcedIdx < 0) {
      // remember a downgrade for this visit, so coming back doesn't stutter again
      try {
        const saved = Number(sessionStorage.getItem("galaxyTier"));
        if (saved > tierIdx && saved < TIERS.length) tierIdx = saved;
      } catch {
        /* ignore */
      }
    }

    if (forcedName === "none") return startWithoutWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: tierIdx < 2 });
    } catch {
      return startWithoutWebGL();
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, TIERS[tierIdx].dpr));
    renderer.setSize(W, H);
    renderer.setClearColor(0x03040a, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03040a, 0.035);
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);

    // Lens shift: in the intro the galaxy sits lower on screen so its core glows
    // beneath the hero text; it eases back to centre for the other states.
    const introShift = () => -H * (W < 768 ? 0.3 : 0.2);
    let offY = introShift();
    const applyLens = () => {
      if (Math.abs(offY) < 0.5) camera.clearViewOffset();
      else camera.setViewOffset(W, H, 0, offY, W, H);
    };
    applyLens();

    // soft round star texture
    const sprite = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const g = c.getContext("2d")!;
      const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.25, "rgba(255,238,210,0.85)");
      gr.addColorStop(0.55, "rgba(150,120,255,0.25)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();

    const galaxy = new THREE.Group();
    scene.add(galaxy);

    // Generated once at the most stars this device could show; lower tiers just
    // draw fewer of them (setDrawRange), so switching tier is instant.
    const starMax = isMobile ? TIERS[1].stars : TIERS[0].stars;
    const bgMax = isMobile ? TIERS[1].bg : TIERS[0].bg;
    const starGeo = new THREE.BufferGeometry();
    const bgGeo = new THREE.BufferGeometry();
    let starMat: THREE.PointsMaterial;
    {
      const count = starMax;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const radius = 9;
      const branches = 5;
      const spin = 1.0;
      const inside = new THREE.Color(0xffd9a0);
      const outside = new THREE.Color(0x6a5cff);
      const c = new THREE.Color();
      for (let i = 0; i < count; i++) {
        const r = Math.pow(Math.random(), 1.6) * radius;
        const ba = ((i % branches) / branches) * Math.PI * 2;
        const sa = r * spin;
        const rnd = () =>
          Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.32 * r;
        pos[i * 3] = Math.cos(ba + sa) * r + rnd();
        pos[i * 3 + 1] = rnd() * 0.42;
        pos[i * 3 + 2] = Math.sin(ba + sa) * r + rnd();
        c.copy(inside).lerp(outside, r / radius);
        col[i * 3] = c.r;
        col[i * 3 + 1] = c.g;
        col[i * 3 + 2] = c.b;
      }
      const g = starGeo;
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      starMat = new THREE.PointsMaterial({
        size: 0.09,
        map: sprite,
        alphaTest: 0.01,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        transparent: true,
      });
      galaxy.add(new THREE.Points(g, starMat));
    }

    {
      const n = bgMax;
      const p = new Float32Array(n * 3);
      for (let s = 0; s < n; s++) {
        const rr = 24 + Math.random() * 40;
        const th = Math.random() * 6.283;
        const ph = Math.acos(2 * Math.random() - 1);
        p[s * 3] = rr * Math.sin(ph) * Math.cos(th);
        p[s * 3 + 1] = rr * Math.cos(ph);
        p[s * 3 + 2] = rr * Math.sin(ph) * Math.sin(th);
      }
      const g = bgGeo;
      g.setAttribute("position", new THREE.BufferAttribute(p, 3));
      scene.add(
        new THREE.Points(
          g,
          new THREE.PointsMaterial({
            size: 0.14,
            map: sprite,
            color: 0xbcd0ff,
            transparent: true,
            opacity: 0.8,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        ),
      );
    }

    const core = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: sprite,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        color: 0xfff0d0,
      }),
    );
    core.scale.set(2.1, 2.1, 1);
    scene.add(core);

    // option "systems" — bright markers shown only in the selector
    const anchors: {
      a: THREE.Object3D;
      el: HTMLElement;
      star: THREE.Sprite;
      mat: THREE.SpriteMaterial;
    }[] = [];
    const labelEls = Array.from(root.querySelectorAll<HTMLElement>(".gx-label"));
    OPTIONS.forEach((o, i) => {
      const ang = (i / OPTIONS.length) * Math.PI * 2;
      const a = new THREE.Object3D();
      a.position.set(Math.cos(ang) * 5.4, 0.2, Math.sin(ang) * 5.4);
      galaxy.add(a);
      const mat = new THREE.SpriteMaterial({
        map: sprite,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        color: 0xbfe6ff,
        opacity: 0,
      });
      const star = new THREE.Sprite(mat);
      star.scale.set(0.9, 0.9, 1);
      a.add(star);
      anchors.push({ a, el: labelEls[i], star, mat });
      routerRef.current.prefetch(o.route);
    });

    // Bloom (the soft glow) only on the "high" tier; it's the most expensive part.
    let composer: EffectComposer | null = null;
    if (TIERS[tierIdx].bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(
        new UnrealBloomPass(new THREE.Vector2(W, H), 0.6, 0.5, 0.18),
      );
    }
    const render = () =>
      composer ? composer.render() : renderer.render(scene, camera);

    let halfRate = false;
    const applyTier = (i: number) => {
      tierIdx = i;
      const t = TIERS[i];
      starGeo.setDrawRange(0, Math.min(t.stars, starMax));
      bgGeo.setDrawRange(0, Math.min(t.bg, bgMax));
      starMat.size = t.size; // slightly bigger stars keep a sparser galaxy looking full
      // without bloom, a bigger soft core sprite fakes the glow almost for free
      core.scale.setScalar(t.bloom ? 2.1 : 4.6);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, t.dpr));
      renderer.setSize(W, H);
      if (!t.bloom && composer) {
        composer.dispose();
        composer = null;
      }
      halfRate = t.halfRate; // "low" draws every other frame (~30 fps), halving GPU work
      root.dataset.quality = t.name;
    };
    applyTier(tierIdx);

    // FPS watchdog: after a short warm-up, add up real frame time; every 2 s of it,
    // check the average and step down a tier if it's below 40 fps. Gaps over
    // 0.9 s (tab switched away, laptop asleep) are skipped, not counted as slowness.
    const wd = { time: 0, frames: 0, last: 0, born: performance.now() };
    const watchdog = (now: number) => {
      if (forcedIdx >= 0 || tierIdx >= TIERS.length - 1) return;
      const gap = now - wd.last;
      wd.last = now;
      if (document.hidden || now - wd.born < 1500 || gap > 900) return;
      wd.time += gap;
      wd.frames++;
      if (wd.time < 2000) return;
      const fps = (wd.frames * 1000) / wd.time;
      root.dataset.fps = String(Math.round(fps)); // last measurement, handy for debugging
      wd.time = 0;
      wd.frames = 0;
      if (fps < 40) {
        applyTier(tierIdx + 1);
        try {
          sessionStorage.setItem("galaxyTier", String(tierIdx));
        } catch {
          /* ignore */
        }
      }
    };
    let frameNo = 0;

    const CENTER = new THREE.Vector3(0, 0, 0);
    const A = new THREE.Vector3(0, 2.4, 10);
    const B = new THREE.Vector3(0, 4.0, 7.0);
    const TOP = new THREE.Vector3(0, 17, 0.001);
    const OVER = new THREE.Vector3(0, 13.5, 4.0);
    camera.position.copy(A);
    const look = new THREE.Vector3(0, 0, 0);
    const TILT_MAX = 0.5;

    type Seg = {
      fp: THREE.Vector3;
      tp: THREE.Vector3;
      fl: THREE.Vector3;
      tl: THREE.Vector3;
      dur: number;
      ease: (t: number) => number;
      onUpd?: (e: number) => void;
      onDone?: () => void;
      t0?: number;
    };
    let seg: Seg | null = null;
    const queue: Seg[] = [];
    const ease_io = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const ease_in = (t: number) => t * t * t;
    const ease_out = (t: number) => 1 - Math.pow(1 - t, 3);
    const go = (
      fp: THREE.Vector3,
      tp: THREE.Vector3,
      fl: THREE.Vector3,
      tl: THREE.Vector3,
      dur: number,
      ease: (t: number) => number,
      onUpd?: (e: number) => void,
      onDone?: () => void,
    ) => queue.push({ fp: fp.clone(), tp: tp.clone(), fl: fl.clone(), tl: tl.clone(), dur, ease, onUpd, onDone });
    const nextSeg = () => {
      seg = queue.shift() || null;
      if (seg) seg.t0 = performance.now();
    };

    let state = "intro";
    let selAnchor: (typeof anchors)[number] | null = null;
    let navigated = false;
    let mx = 0,
      my = 0,
      vel = 0,
      velX = 0,
      dragging = false,
      lastX = 0,
      lastY = 0,
      flatten = false,
      navLock = 0;
    let downX = 0,
      downY = 0,
      downT = 0,
      isTouch = false;

    const setState = (s: string) => {
      state = s;
      root.dataset.state = s;
    };
    const busy = () => seg !== null || state === "moving" || state === "dive";
    const lock = (ms: number) => (navLock = performance.now() + ms + 650);

    const toSelect = () => {
      if (busy() || state !== "intro") return;
      setState("moving");
      flatten = false;
      lock(1200);
      go(camera.position, B, CENTER, CENTER, 1200, ease_io, undefined, () => setState("select"));
      nextSeg();
    };
    const toIntro = () => {
      if (busy() || state !== "select") return;
      setState("moving");
      flatten = false;
      lock(1000);
      go(camera.position, A, CENTER, CENTER, 1000, ease_io, undefined, () => setState("intro"));
      nextSeg();
    };
    const toOverview = () => {
      if (busy() || state !== "select") return;
      setState("moving");
      flatten = true;
      lock(1300);
      go(camera.position, OVER, CENTER, CENTER, 1300, ease_io, undefined, () => setState("overview"));
      nextSeg();
    };
    const fromOverview = () => {
      if (busy() || state !== "overview") return;
      setState("moving");
      flatten = false;
      lock(1100);
      // leaving contact: drop the #contact from the address bar
      if (window.location.hash) history.replaceState(history.state, "", window.location.pathname);
      go(camera.position, B, CENTER, CENTER, 1100, ease_io, undefined, () => setState("select"));
      nextSeg();
    };
    // straight to the contact view from anywhere (hero button, nav, Contact star)
    const toContact = () => {
      if (state === "overview") return;
      if (state === "select") return toOverview();
      if (busy() || state !== "intro") return;
      setState("moving");
      flatten = true;
      lock(1900);
      go(camera.position, B, CENTER, CENTER, 750, ease_io);
      go(B, OVER, CENTER, CENTER, 1150, ease_io, undefined, () => setState("overview"));
      nextSeg();
    };

    // the plunge into a chosen star, then route
    const runDive = (idx: number, leadIn: boolean) => {
      if (state === "dive") return;
      selAnchor = anchors[idx];
      setState("dive");
      navigated = false;
      flatten = false;
      const sp = new THREE.Vector3();
      selAnchor.a.getWorldPosition(sp);
      const star = selAnchor.star;
      const route = OPTIONS[idx].route;
      let diveFrom = camera.position.clone();
      if (leadIn) {
        go(camera.position, B, CENTER, CENTER, 650, ease_io);
        diveFrom = B;
      }
      go(diveFrom, TOP, CENTER, CENTER, leadIn ? 1000 : 1150, ease_io);
      go(TOP, new THREE.Vector3(sp.x, 5.6, sp.z), CENTER, sp, 1050, ease_io);
      go(
        new THREE.Vector3(sp.x, 5.6, sp.z),
        new THREE.Vector3(sp.x, sp.y + 0.3, sp.z),
        sp,
        sp,
        900,
        ease_in,
        (e) => {
          star.scale.setScalar(0.9 + e * e * 26);
          flash.style.opacity = String(Math.max(0, (e - 0.5) / 0.5));
          if (e > 0.9 && !navigated) {
            navigated = true;
            routerRef.current.push(route);
          }
        },
      );
      nextSeg();
    };

    // nav / map click: pass through the selector, then dive
    const diveViaSelector = (idx: number) => {
      if (state === "dive" || state === "moving") return;
      if (state === "select") {
        runDive(idx, false);
        return;
      }
      setState("moving");
      flatten = false;
      go(camera.position, B, CENTER, CENTER, 900, ease_io, undefined, () => {
        setState("select");
        timers.push(setTimeout(() => runDive(idx, false), 520));
      });
      nextSeg();
    };

    const selectOption = (idx: number) => {
      if (busy() || state !== "select") return;
      runDive(idx, false);
    };

    labelEls.forEach((el, i) => {
      const h = (ev: Event) => {
        ev.stopPropagation();
        selectOption(i);
      };
      el.addEventListener("click", h);
      (el as HTMLElement & { _h?: EventListener })._h = h;
    });

    // external trigger from the nav / map cards
    const onGalaxyDive = (ev: Event) => {
      const route = (ev as CustomEvent).detail?.route as string | undefined;
      if (route === CONTACT) return toContact();
      const idx = OPTIONS.findIndex((o) => o.route === route);
      if (idx >= 0) diveViaSelector(idx);
    };
    window.addEventListener("galaxy-dive", onGalaxyDive as EventListener);
    // "back to the galaxy" button on the contact view
    const onGalaxyNav = (ev: Event) => {
      if ((ev as CustomEvent).detail?.to === "select") fromOverview();
    };
    window.addEventListener("galaxy-nav", onGalaxyNav as EventListener);
    const onHash = () => {
      if (window.location.hash !== "#contact") return;
      history.replaceState(history.state, "", window.location.pathname);
      toContact();
    };
    window.addEventListener("hashchange", onHash);

    // input
    const onWheel = (e: WheelEvent) => {
      if (busy() || performance.now() < navLock) return;
      // scrolling inside the contact panels scrolls them, not the galaxy
      const sc = (e.target as HTMLElement | null)?.closest?.(".gx-scroll") as HTMLElement | null;
      if (sc && state === "overview") {
        const canUp = sc.scrollTop > 0;
        const canDown = sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1;
        if ((e.deltaY < 0 && canUp) || (e.deltaY > 0 && canDown)) return;
      }
      if (state === "intro" && e.deltaY > 0) toSelect();
      else if (state === "select" && e.deltaY > 0) toOverview();
      else if (state === "select" && e.deltaY < 0) toIntro();
      else if (state === "overview" && e.deltaY < 0) fromOverview();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      // Mouse: don't start a drag from buttons/links. Touch: a swipe may start
      // anywhere (e.g. on the hero buttons) except inside the scrolling contact panels.
      const blocker = e.pointerType === "touch" ? ".gx-scroll" : ".gx-ui";
      if (t && t.closest && t.closest(blocker)) return;
      if (state !== "select" && state !== "intro" && state !== "overview") return;
      dragging = true;
      isTouch = e.pointerType === "touch";
      lastX = e.clientX;
      lastY = e.clientY;
      downX = e.clientX;
      downY = e.clientY;
      downT = performance.now();
    };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * -2;
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      galaxy.rotation.y += dx * 0.005;
      vel = dx * 0.005;
      // vertical tilt is mouse-only; on touch, vertical is reserved for swipe-nav
      if (!isTouch && (state === "intro" || state === "select")) {
        galaxy.rotation.x = clamp(galaxy.rotation.x + dy * 0.004, -TILT_MAX, TILT_MAX);
        velX = dy * 0.004;
      }
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      // touch: a vertical swipe moves between intro / selector / overview.
      // On "pointercancel" the event's position can be stale, so use the last move.
      if (dragging && isTouch) {
        const endX = e.type === "pointercancel" ? lastX : e.clientX;
        const endY = e.type === "pointercancel" ? lastY : e.clientY;
        const tdx = endX - downX;
        const tdy = endY - downY;
        const tdt = performance.now() - downT;
        const vertical = Math.abs(tdy) > 40 && Math.abs(tdy) > Math.abs(tdx) * 1.2;
        if (vertical && (tdt < 1000 || Math.abs(tdy) > 140)) {
          if (tdy < 0) {
            if (state === "intro") toSelect();
            else if (state === "select") toOverview();
          } else {
            if (state === "overview") fromOverview();
            else if (state === "select") toIntro();
          }
        }
      }
      dragging = false;
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointerleave", onUp);
    window.addEventListener("pointercancel", onUp);

    const v = new THREE.Vector3();
    const projectLabels = () => {
      const show = state === "select";
      let nearest = -Infinity;
      let nIdx = -1;
      for (let i = 0; i < anchors.length; i++) {
        anchors[i].a.getWorldPosition(v);
        v.project(camera);
        const behind = v.z > 1;
        const sx = (v.x * 0.5 + 0.5) * W;
        const sy = (-v.y * 0.5 + 0.5) * H;
        const el = anchors[i].el;
        el.style.transform = `translate(-50%,-50%) translate(${sx}px,${sy}px)`;
        const vis = show && !behind;
        el.style.opacity = vis ? "1" : "0";
        el.style.pointerEvents = vis ? "auto" : "none";
        if (vis && -v.z > nearest) {
          nearest = -v.z;
          nIdx = i;
        }
      }
      for (let j = 0; j < anchors.length; j++)
        anchors[j].el.classList.toggle("gx-focus", j === nIdx && show);
    };

    let raf = 0;
    const animate = () => {
      const now = performance.now();
      watchdog(now);
      if (seg) {
        const t = Math.min(1, (now - (seg.t0 || now)) / seg.dur);
        const e = seg.ease(t);
        camera.position.lerpVectors(seg.fp, seg.tp, e);
        look.lerpVectors(seg.fl, seg.tl, e);
        camera.lookAt(look);
        if (seg.onUpd) seg.onUpd(e);
        if (t >= 1) {
          const d = seg.onDone;
          seg = null;
          if (d) d();
          nextSeg();
        }
      } else {
        if ((state === "intro" || state === "select") && !reduce)
          camera.position.x += (mx * 1.1 - camera.position.x) * 0.04;
        camera.lookAt(0, 0, 0);
      }
      const autoSpin = (state === "intro" || state === "overview") && !reduce ? 0.0011 : 0;
      const canSpin = state === "intro" || state === "select" || state === "overview";
      galaxy.rotation.y += autoSpin + (canSpin && !dragging ? vel : 0);
      if (!dragging) vel *= 0.96;
      if (!dragging && (state === "intro" || state === "select")) {
        galaxy.rotation.x = clamp(galaxy.rotation.x + velX, -TILT_MAX, TILT_MAX);
        velX *= 0.9;
      }
      if (flatten) {
        galaxy.rotation.x += (0 - galaxy.rotation.x) * 0.12;
        velX = 0;
      }
      // fade the section markers: visible only in the selector (or the one being dived into)
      for (const an of anchors) {
        const target =
          state === "select" ? 1 : (state === "dive" || state === "moving") && an === selAnchor ? 1 : 0;
        an.mat.opacity += (target - an.mat.opacity) * 0.12;
      }
      const wantY = state === "intro" ? introShift() : 0;
      if (offY !== wantY) {
        offY = Math.abs(wantY - offY) < 0.5 ? wantY : offY + (wantY - offY) * 0.06;
        applyLens();
      }
      if (!halfRate || (frameNo++ & 1) === 0) render();
      projectLabels();
      raf = requestAnimationFrame(animate);
    };

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      renderer.setSize(W, H);
      if (composer) composer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      applyLens();
    };
    window.addEventListener("resize", onResize);

    // entry intent from the nav / back link (survives client navigation)
    let enter: string | null = null;
    try {
      enter = sessionStorage.getItem("galaxyEnter");
      sessionStorage.removeItem("galaxyEnter");
    } catch {
      /* ignore */
    }
    // "#contact" in the address (nav from a section, footer, old /contact links)
    // is a one-shot instruction: use it, then strip it, so it doesn't linger in
    // history and pull later Back / "back to the galaxy" visits onto the contact view.
    const contactHash = window.location.hash === "#contact";
    if (contactHash) history.replaceState(history.state, "", window.location.pathname);
    // "emerge:<section>"  = Contact clicked inside a section → out of its star, on to the contact view
    // "back:<section>"    = "back to the galaxy" / browser Back → out of its star, settle on the selector
    const starIdx = (prefix: string) =>
      enter && enter.startsWith(prefix)
        ? OPTIONS.findIndex((o) => o.route === `/${enter!.slice(prefix.length)}`)
        : -1;
    const emergeIdx = starIdx("emerge:");
    const backIdx = starIdx("back:");
    // Common opening for both: start inside the star (the white flash the dive
    // ended on) and pull straight back out of it, high above the star.
    const pullOutOfStar = (idx: number, total: number) => {
      const an = anchors[idx];
      selAnchor = an;
      galaxy.rotation.x = 0;
      galaxy.updateMatrixWorld(true);
      const sp = new THREE.Vector3();
      an.a.getWorldPosition(sp);
      const near = new THREE.Vector3(sp.x, sp.y + 0.3, sp.z);
      const above = new THREE.Vector3(sp.x, 5.6, sp.z);
      camera.position.copy(near);
      look.copy(sp);
      camera.lookAt(sp);
      an.mat.opacity = 1;
      an.star.scale.setScalar(26.9);
      offY = 0;
      applyLens();
      flash.style.transition = "none";
      flash.style.opacity = "1";
      setState("moving");
      flatten = true;
      lock(total);
      go(near, above, sp, sp, 1100, ease_out, (e) => {
        an.star.scale.setScalar(0.9 + (1 - e) * (1 - e) * 26);
        flash.style.opacity = String(Math.max(0, 1 - e * 1.7));
      });
      return { an, sp, above };
    };
    if (backIdx >= 0) {
      // the dive in reverse: out of the star, rise and swing back to the
      // star-selector view (page 2), the section's star still marked.
      const { sp, above } = pullOutOfStar(backIdx, 2900);
      go(above, B, sp, CENTER, 1800, ease_io, (e) => {
        if (e > 0.25) flatten = false; // hand the tilt back as we arrive
      }, () => {
        flash.style.transition = "";
        selAnchor = null;
        setState("select");
      });
      nextSeg();
    } else if (emergeIdx >= 0) {
      // Contact clicked inside a section: start inside that section's star (the
      // white flash the dive ended on), pull back out of it, then glide down to
      // the top-down contact view — the dive played in reverse.
      const { sp, above } = pullOutOfStar(emergeIdx, 2600);
      go(above, OVER, sp, CENTER, 1500, ease_io, (e) => {
        if (e > 0.35) selAnchor = null; // let the star's marker fade back
      }, () => {
        flash.style.transition = "";
        setState("overview");
      });
      nextSeg();
    } else if (enter === "select" || enter?.startsWith("back:")) {
      // "back to the galaxy" (button or browser Back) always means the stars page
      camera.position.copy(B);
      setState("select");
    } else if (enter === "overview" || contactHash) {
      // arriving at /#contact (nav from another page, footer, old /contact links)
      camera.position.copy(OVER);
      flatten = true;
      galaxy.rotation.x = 0;
      offY = 0;
      applyLens();
      setState("overview");
    } else if (enter && enter.startsWith("dive:")) {
      const idx = OPTIONS.findIndex((o) => o.route === `/${enter!.slice(5)}`);
      setState("intro");
      if (idx >= 0) timers.push(setTimeout(() => diveViaSelector(idx), 400));
    } else {
      setState("intro");
    }

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointerleave", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("galaxy-dive", onGalaxyDive as EventListener);
      window.removeEventListener("galaxy-nav", onGalaxyNav as EventListener);
      window.removeEventListener("hashchange", onHash);
      labelEls.forEach((el) => {
        const h = (el as HTMLElement & { _h?: EventListener })._h;
        if (h) el.removeEventListener("click", h);
      });
      composer?.dispose();
      renderer.dispose();
    };
  }, []);

  const dive = (route: string) =>
    window.dispatchEvent(new CustomEvent("galaxy-dive", { detail: { route } }));

  return (
    <div
      ref={containerRef}
      data-state="intro"
      // touch-none: the galaxy handles its own swipes/drags, so the phone's browser
      // doesn't claim vertical swipes as page scroll / pull-to-refresh
      className="group fixed inset-0 z-0 touch-none overflow-hidden overscroll-none bg-[#03040a]"
    >
      <canvas className="absolute inset-0 block h-full w-full" />

      {/* intro — hero: who I am at a glance; the galaxy core glows beneath it */}
      <div className="gx-ui pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-data-[state=intro]:opacity-100">
        {/* soft fade so the text reads cleanly over the stars */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,10,0.78)_0%,rgba(3,4,10,0.4)_45%,transparent_68%)] md:bg-[linear-gradient(90deg,rgba(3,4,10,0.82)_0%,rgba(3,4,10,0.45)_42%,transparent_66%)]"
        />

        <div className="absolute inset-x-0 top-[11vh] mx-auto flex max-w-6xl flex-col-reverse items-center gap-6 px-6 md:top-[15vh] md:flex-row md:justify-between md:gap-12">
          <div className="text-center md:text-left">
            <h1 className="text-[clamp(44px,7vw,88px)] font-bold leading-none tracking-tight text-white [text-shadow:0_2px_44px_rgba(0,0,0,0.9)]">
              {profile.name}{" "}
              <span className="whitespace-nowrap text-[0.42em] font-medium tracking-normal text-white/60">
                ({profile.nickname})
              </span>
            </h1>
            <p className="mt-5 text-lg font-medium text-white sm:text-xl [text-shadow:0_2px_22px_rgba(0,0,0,0.95)]">
              {profile.headline}
            </p>
            <p className="mt-2 font-mono text-[13px] tracking-wide text-[#9fdcff] sm:text-[15px] [text-shadow:0_2px_22px_rgba(0,0,0,0.95)]">
              {profile.focus.join(" · ")}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-[#4cc9f0]" aria-hidden />
              {profile.location}
            </p>

            <div className="pointer-events-none mt-7 flex flex-wrap justify-center gap-2 sm:gap-3 group-data-[state=intro]:pointer-events-auto md:justify-start">
              <button
                onClick={() => dive("/projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#4cc9f0] px-3.5 py-2.5 text-sm font-semibold sm:px-5 sm:py-3 text-[#04050d] transition-colors hover:bg-[#7dd8f5]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              <button
                onClick={() => dive("/contact")}
                className="inline-flex cursor-pointer items-center rounded-xl border border-white/20 bg-[#070b16]/55 px-3.5 py-2.5 text-sm font-medium text-white sm:px-5 sm:py-3 backdrop-blur-sm transition-colors hover:border-[#8fd6ff]/60"
              >
                Contact
              </button>
            </div>

            {/* socials — inline on mobile, bottom-left corner on desktop */}
            <div className="pointer-events-none mt-5 flex justify-center gap-3 group-data-[state=intro]:pointer-events-auto md:hidden">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#070b16]/60 text-white/75"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <Image
            src="/me.jpg"
            alt={`Portrait of ${profile.name}`}
            width={750}
            height={1000}
            loading="eager"
            className="h-28 w-28 shrink-0 rounded-full object-cover object-top ring-2 ring-[#4cc9f0]/45 shadow-[0_0_50px_-8px_rgba(76,201,240,0.45)] md:aspect-[4/5] md:h-auto md:w-[clamp(200px,19vw,270px)] md:rounded-2xl md:ring-1"
          />
        </div>

        <div className="pointer-events-none absolute bottom-8 left-8 hidden flex-col items-center gap-3 group-data-[state=intro]:pointer-events-auto md:flex">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#070b16]/60 text-white/70 backdrop-blur-sm transition-colors hover:border-[#8fd6ff]/60 hover:text-white"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <span aria-hidden className="h-14 w-px bg-white/20" />
        </div>

        <button
          onClick={() => window.dispatchEvent(new WheelEvent("wheel", { deltaY: 1 }))}
          className="pointer-events-none absolute bottom-14 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-white/75 group-data-[state=intro]:pointer-events-auto"
        >
          <span className="relative h-[34px] w-[22px] rounded-xl border border-white/40">
            <span className="gx-dot absolute left-1/2 top-1.5 h-1.5 w-[3px] -translate-x-1/2 rounded bg-[#8fd6ff]" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em]">
            <span className="pointer-coarse:hidden">SCROLL</span>
            <span className="hidden pointer-coarse:inline">SWIPE UP</span> TO EXPLORE
          </span>
          <span className="-mt-1 font-mono text-[10px] tracking-[0.2em] text-white/50 group-data-[quality=none]:hidden">DRAG TO SPIN</span>
        </button>
      </div>

      {/* select hint */}
      <div className="gx-ui pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 text-center font-mono text-[12px] tracking-[0.1em] text-white/65 opacity-0 transition-opacity duration-500 group-data-[state=select]:opacity-100">
        drag to spin · tap a star to enter ·{" "}
        <span className="pointer-coarse:hidden">scroll down</span>
        <span className="hidden pointer-coarse:inline">swipe up</span> to get in touch
      </div>

      {/* option labels (positioned by JS) */}
      <div className="gx-ui pointer-events-none absolute inset-0">
        {OPTIONS.map((o) => (
          <button
            key={o.route}
            className="gx-label absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center whitespace-nowrap rounded-full border border-[#8fd6ff]/35 bg-[#080c1a]/60 px-4 py-2.5 font-mono text-[13px] tracking-[0.06em] text-[#cfe4ff] opacity-0 backdrop-blur-sm transition-[color,border-color,box-shadow] before:mr-2 before:inline-block before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#7fd0ff] before:shadow-[0_0_8px_#7fd0ff]"
          >
            {o.label}
          </button>
        ))}
      </div>

      {/* overview — top-down galaxy with the contact panels either side */}
      <GalaxyContact />

      {/* dive flash */}
      <div className="gx-flash pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-500 [background:radial-gradient(circle_at_50%_50%,#fff_0%,#cfe0ff_25%,#6a5cff_60%,#03040a_100%)]" />
    </div>
  );
}

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, GraduationCap, MapPin, X } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { experience, type Experience as Role } from "@/data/experience";
import { education, type Course } from "@/data/education";
import { skillGroups } from "@/data/skills";

/* ------------------------------------------------------------------ */
/* Dates                                                               */
/* ------------------------------------------------------------------ */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Month as a single number (year * 12 + month), so ranges are plain subtraction. */
type MonthIndex = number;

function parseMonth(text: string): MonthIndex | null {
  const [mon, year] = text.trim().split(/\s+/);
  const m = MONTHS.indexOf(mon?.slice(0, 3));
  const y = Number(year);
  return m >= 0 && Number.isFinite(y) ? y * 12 + m : null;
}

/** "April 2026" → index; used for the graduation marker. */
function parseLongMonth(text: string): MonthIndex | null {
  return parseMonth(text.replace(/^(\w{3})\w*/, "$1"));
}

/* ------------------------------------------------------------------ */
/* Skill → role matching (toolkit highlighting)                         */
/* ------------------------------------------------------------------ */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Skills whose name doesn't match a role's tech badges, but which the role's
 * own description covers. Keys must match names in data/skills.ts.
 */
const EXTRA_SKILL_ROLES: Record<string, string[]> = {
  "HPC clusters (Narval, Trillium)": ["chemistry-ra"],
  "Molecular dynamics": ["chemistry-ra"],
  "Scientific workflow automation": ["chemistry-ra"],
  "Simulation & modelling": ["chemistry-ra", "scientific-computing-ra"],
  "Numerical methods": ["scientific-computing-ra"],
  "ODE solvers (RK45 / Dormand–Prince)": ["scientific-computing-ra"],
  "Feature engineering": ["scientific-computing-ra"],
  "Leakage-safe validation": ["scientific-computing-ra"],
  "Model evaluation (PR-AUC, precision / recall)": ["scientific-computing-ra"],
  "Research & scientific writing": ["scientific-computing-ra"],
  "Financial sentiment analysis": ["mqs"],
  "AI coding tools (Claude Code, Codex)": ["mqs"],
  "Testing (pytest, Vitest)": ["mqs"],
  "Data ingestion from REST APIs": ["mqs"],
  "Technical indicators": ["mqs"],
};

/** Roles that used a skill: its name starts with one of the role's tech badges, or it's listed above. */
function rolesUsing(skill: string): Role[] {
  const key = norm(skill);
  const extra = EXTRA_SKILL_ROLES[skill] ?? [];
  return experience.filter(
    (job) =>
      extra.includes(job.id) ||
      job.tech.some((t) => {
        const n = norm(t);
        return n.length >= 3 ? key === n || key.startsWith(n) : key === n;
      }),
  );
}

/* ------------------------------------------------------------------ */
/* Time map                                                             */
/* ------------------------------------------------------------------ */

function TimeMap({ now, active }: { now: MonthIndex; active: Set<string> | null }) {
  const ranges = experience.map((job) => {
    const start = parseMonth(job.start) ?? now;
    const end = job.end === "Present" ? now : (parseMonth(job.end) ?? now);
    return { job, start, end };
  });

  const from = Math.min(...ranges.map((r) => r.start));
  const to = now + 1; // end of the current month
  const span = to - from;
  const pct = (m: MonthIndex) => `${(((m - from) / span) * 100).toFixed(3)}%`;
  const width = (a: MonthIndex, b: MonthIndex) => `${(((b - a) / span) * 100).toFixed(3)}%`;

  const graduated = parseLongMonth(education.graduation);

  // Axis labels at the start of each term (Jan, May, Sep).
  const ticks: MonthIndex[] = [];
  for (let m = from; m < to; m++) if (m % 12 === 0 || m % 12 === 4 || m % 12 === 8) ticks.push(m);

  const laneLabel = "mb-1.5 flex items-baseline justify-between gap-3 text-xs";

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="relative">
        {/* term gridlines + "now" line, behind everything */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {ticks.map((m) => (
            <span key={m} className="absolute inset-y-0 w-px bg-border/70" style={{ left: pct(m) }} />
          ))}
          <span
            className="absolute inset-y-0 w-px border-l border-dashed border-accent/60"
            style={{ left: pct(now + 0.5) }}
          />
        </div>

        <p className="relative mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Work</p>
        <ul className="relative space-y-4">
          {ranges.map(({ job, start, end }) => {
            const ongoing = job.end === "Present";
            const dim = active !== null && !active.has(job.id);
            return (
              <li key={job.id} className={cn("transition-opacity duration-300", dim && "opacity-25")}>
                <a href={`#role-${job.id}`} className="group block" aria-label={`${job.role}, ${job.start} to ${job.end}`}>
                  <div className="relative h-9">
                    <span
                      className="absolute top-0 truncate pr-2 text-xs font-medium text-foreground/90 transition-colors group-hover:text-accent"
                      style={{ left: pct(start), maxWidth: `calc(100% - ${pct(start)})` }}
                    >
                      {job.short}
                      <span className="ml-2 hidden font-mono font-normal text-muted sm:inline">
                        {job.start} – {job.end}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "absolute bottom-0 h-2.5 rounded-full bg-gradient-to-r from-accent/70 to-accent transition-shadow group-hover:shadow-[0_0_18px_color-mix(in_oklab,var(--accent)_60%,transparent)]",
                        ongoing && "rounded-r-none",
                      )}
                      style={{ left: pct(start), width: width(start, end + 1) }}
                    />
                    {ongoing && (
                      <span
                        className="absolute bottom-[1px] h-2 w-2 -translate-x-1/2 animate-pulse rounded-full bg-accent shadow-[0_0_10px_var(--accent)]"
                        style={{ left: pct(end + 1) }}
                      />
                    )}
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="relative mb-3 mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Education</p>
        <div className={cn("relative transition-opacity duration-300", active !== null && "opacity-25")}>
          <div className={laneLabel}>
            <span className="truncate font-medium text-foreground/90">
              BSc Computer Science &amp; Physics
              <span className="ml-2 hidden font-normal text-muted sm:inline">Memorial University</span>
            </span>
          </div>
          {graduated !== null && (
            <div className="relative h-2.5">
              {/* fades in from the left: the degree started before this window */}
              <span
                className="absolute bottom-0 left-0 h-2.5 rounded-r-full bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--foreground)_25%,transparent)] to-[color-mix(in_oklab,var(--foreground)_45%,transparent)]"
                style={{ width: width(from, graduated + 1) }}
              />
              <span
                className="absolute top-1/2 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-accent"
                style={{ left: pct(graduated + 1) }}
              >
                <GraduationCap className="h-3 w-3" />
              </span>
              <span
                className="absolute top-4 ml-3 whitespace-nowrap font-mono text-[11px] text-muted"
                style={{ left: pct(graduated + 1) }}
              >
                Graduated {education.graduation}
              </span>
            </div>
          )}
        </div>

        {/* axis */}
        <div className="relative mt-10 h-5 border-t border-border">
          {ticks.map((m) => (
            <span
              key={m}
              className="absolute top-1.5 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-muted first:translate-x-0"
              style={{ left: pct(m) }}
            >
              {MONTHS[m % 12]} <span className="hidden sm:inline">{Math.floor(m / 12)}</span>
              <span className="sm:hidden">&rsquo;{String(Math.floor(m / 12)).slice(2)}</span>
            </span>
          ))}
          <span
            className="absolute top-1.5 -translate-x-1/2 font-mono text-[10px] font-medium text-accent"
            style={{ left: pct(now + 0.5) }}
          >
            Now
          </span>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">Click a bar to jump to that role.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Role card                                                            */
/* ------------------------------------------------------------------ */

function RoleCard({ job, dim, skill }: { job: Role; dim: boolean; skill: string | null }) {
  const [open, setOpen] = useState(false);
  const skillKey = skill ? norm(skill) : null;
  const ongoing = job.end === "Present";

  return (
    <article
      id={`role-${job.id}`}
      className={cn(
        "scroll-mt-28 rounded-2xl border border-border bg-card p-6 transition-opacity duration-300",
        dim && "opacity-35",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h3 className="text-lg font-semibold">{job.role}</h3>
          <p className="mt-0.5 text-sm text-accent">
            {job.org}
            {job.orgNote && <span className="text-muted"> · {job.orgNote}</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {ongoing && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] px-2.5 py-1 text-xs font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Current
            </span>
          )}
          <span className="font-mono text-xs text-muted">
            {job.start} – {job.end}
          </span>
        </div>
      </div>

      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
        <MapPin className="h-3.5 w-3.5" />
        {job.location}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-muted">{job.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.tech.map((tech) => {
          const hit = skillKey !== null && (skillKey === norm(tech) || skillKey.startsWith(norm(tech)));
          return (
            <Badge
              key={tech}
              className={cn(hit && "border-accent text-accent")}
            >
              {tech}
            </Badge>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="space-y-2.5 pt-5">
              {job.highlights.map((point, j) => (
                <li key={j} className="flex gap-3 text-sm text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-sm">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 font-medium text-foreground/90 transition-colors hover:text-accent"
        >
          {open ? "Fewer details" : "More details"}
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")} />
        </button>
        {job.link && (
          <Link
            href={job.link.href}
            className="group inline-flex items-center gap-1.5 text-accent transition-colors hover:text-foreground"
          >
            {job.link.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Course details dialog                                                */
/* ------------------------------------------------------------------ */

function CourseDialog({ course, onClose, onSelect }: {
  course: Course | null;
  onClose: () => void;
  onSelect: (c: Course) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Courses in the same subject, for the previous / next buttons.
  const group = course ? education.courseGroups.find((g) => g.courses.includes(course)) : undefined;
  const list = group?.courses ?? [];
  const idx = course ? list.indexOf(course) : -1;
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;

  useEffect(() => {
    if (!course) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && prev) onSelect(prev);
      if (e.key === "ArrowRight" && next) onSelect(next);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [course, prev, next, onClose, onSelect]);

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          key="course-dialog"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-dialog-title"
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-7"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent">
                  {course.code}
                  {group && <span className="text-muted"> · {group.subject}</span>}
                </p>
                <h4 id="course-dialog-title" className="mt-2 text-xl font-semibold tracking-tight">
                  {course.title}
                </h4>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="-mr-2 -mt-1 rounded-lg p-2 text-muted transition-colors hover:text-foreground"
                aria-label="Close course details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 leading-relaxed text-muted">{course.summary}</p>

            <p className="mb-2 mt-5 text-xs font-medium uppercase tracking-wide text-muted">Topics</p>
            <div className="flex flex-wrap gap-1.5">
              {course.topics.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
              <button
                type="button"
                onClick={() => prev && onSelect(prev)}
                disabled={!prev}
                className="inline-flex min-w-0 items-center gap-1.5 text-muted transition-colors hover:text-accent disabled:invisible"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">{prev?.title}</span>
              </button>
              <button
                type="button"
                onClick={() => next && onSelect(next)}
                disabled={!next}
                className="inline-flex min-w-0 items-center gap-1.5 text-muted transition-colors hover:text-accent disabled:invisible"
              >
                <span className="truncate">{next?.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Page section                                                         */
/* ------------------------------------------------------------------ */

function SubHeading({ id, title, description }: { id?: string; title: string; description?: string }) {
  return (
    <Reveal>
      <div id={id} className="mb-6 mt-24 scroll-mt-28">
        <div className="flex items-center gap-4">
          <h3 className="shrink-0 font-mono text-sm uppercase tracking-[0.2em] text-accent">{title}</h3>
          <span className="h-px flex-1 bg-border" />
        </div>
        {description && <p className="mt-3 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
    </Reveal>
  );
}

/**
 * Experience page: time map → roles → education by subject → toolkit.
 * `now` comes from the server so the "Present" bars render the same on both sides.
 */
export function Experience({ now }: { now: { year: number; month: number } }) {
  const nowIndex = now.year * 12 + now.month;
  const [skill, setSkill] = useState<string | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const closeCourse = useCallback(() => setCourse(null), []);

  const usedBy = skill ? rolesUsing(skill) : null;
  const active = usedBy ? new Set(usedBy.map((r) => r.id)) : null;

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Research & development roles"
        description="Hands-on work across quantitative finance, computational chemistry and scientific computing, plus the education and toolkit behind it."
      />

      <Reveal>
        <TimeMap now={nowIndex} active={active} />
      </Reveal>

      <div className="mt-10 space-y-5">
        {experience.map((job, i) => (
          <Reveal key={job.id} delay={i * 0.05}>
            <RoleCard job={job} dim={active !== null && !active.has(job.id)} skill={skill} />
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <SubHeading
        id="education"
        title="Education"
        description="Every computer science, physics and maths course in my degree. Click a course to see what it covered."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-accent">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">{education.degree}</p>
                <p className="text-sm text-muted">
                  {education.school} · {education.location}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-muted">Graduated {education.graduation}</span>
          </div>
        </Reveal>

        {education.courseGroups.map((group, i) => (
          <Reveal
            key={group.subject}
            delay={i * 0.05}
            className={cn(i === 0 ? "lg:col-span-3" : i === 1 ? "lg:col-span-2" : "lg:col-span-1")}
          >
            <div className="h-full rounded-2xl border border-border bg-card p-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-sm text-accent">{group.subject}</p>
                <span className="shrink-0 whitespace-nowrap font-mono text-xs text-muted">{group.courses.length} courses</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.courses.map((course) => (
                  <button
                    key={course.code}
                    type="button"
                    onClick={() => setCourse(course)}
                    className="group inline-flex items-center gap-2 rounded-lg border border-border bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] px-3 py-1.5 text-left text-[13px] text-foreground/90 transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
                      {course.code.split(" ")[1]}
                    </span>
                    {course.title}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal className="lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
            <div>
              <p className="font-semibold">{education.prior.title}</p>
              <p className="text-sm text-muted">
                {education.prior.issuer} · {education.prior.location}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {education.prior.subjects.map((subject) => (
                <Badge key={subject}>
                  <span className="mr-1 font-semibold text-accent">{education.prior.grade}</span>
                  {subject}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <p className="mt-4 text-xs text-muted">
        Course descriptions are my own summaries of the Memorial University Calendar.
      </p>

      {/* Toolkit */}
      <SubHeading
        id="toolkit"
        title="Toolkit"
        description="The languages, tools and methods I work with. Skills with a dot were used in one of the roles above: click one to see where."
      />

      <AnimatePresence>
        {skill && usedBy && (
          <motion.div
            key="used-by"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="sticky top-20 z-20 mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-accent/50 bg-card/95 px-4 py-3 text-sm backdrop-blur"
          >
            <span className="font-medium text-accent">{skill}</span>
            <span className="text-muted">used in</span>
            {usedBy.map((job) => (
              <a key={job.id} href={`#role-${job.id}`} className="underline decoration-border underline-offset-4 hover:text-accent">
                {job.short}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setSkill(null)}
              className="ml-auto inline-flex items-center gap-1 text-muted hover:text-foreground"
              aria-label="Clear skill highlight"
            >
              <X className="h-4 w-4" />
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-10">
        {skillGroups.map((group) => (
          <Reveal key={group.name}>
            <div>
              <p className="mb-4 text-sm font-semibold">{group.name}</p>
              <div className="divide-y divide-border rounded-2xl border border-border bg-card">
                {group.categories.map((category) => (
                  <div key={category.name} className="grid gap-3 p-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <p className="pt-1 text-sm text-muted">{category.name}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {category.skills.map((name) => {
                        const linked = rolesUsing(name).length > 0;
                        const selected = skill === name;
                        if (!linked) {
                          return (
                            <span
                              key={name}
                              className="rounded-lg border border-border px-2.5 py-1 text-[13px] text-foreground/80"
                            >
                              {name}
                            </span>
                          );
                        }
                        return (
                          <button
                            key={name}
                            type="button"
                            onClick={() => setSkill(selected ? null : name)}
                            aria-pressed={selected}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[13px] transition-colors",
                              selected
                                ? "border-accent bg-[color-mix(in_oklab,var(--accent)_16%,transparent)] text-accent"
                                : "border-border text-foreground/90 hover:border-accent hover:text-accent",
                            )}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            {name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <CourseDialog course={course} onClose={closeCourse} onSelect={setCourse} />
    </Section>
  );
}

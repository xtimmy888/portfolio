"use client";

import { ChevronUp, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SOCIALS_NO_EMAIL as SOCIALS } from "@/components/socials";
import { profile } from "@/data/profile";

/**
 * Contact, shown on the galaxy's third view (the top-down overview).
 * Two frosted-glass panels sit either side of the spiral so the galaxy core
 * stays visible in the middle; on small screens they stack and scroll.
 */

// translucent "glass" surface: dark tint + blur, so stars show through softly
const glass =
  "rounded-2xl border border-white/[0.14] bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-[2px] shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]";

// panels only take clicks while the overview is showing
const live = "pointer-events-none group-data-[state=overview]:pointer-events-auto";

const ROWS: { label: string; value: string; href?: string; Icon: typeof Mail }[] = [
  { label: "Email", value: profile.email, href: profile.socials.email, Icon: Mail },
  { label: "Location", value: profile.location, Icon: MapPin },
];

export function GalaxyContact() {
  const back = () => window.dispatchEvent(new CustomEvent("galaxy-nav", { detail: { to: "select" } }));

  return (
    // `dark` forces the dark theme tokens here, whatever the site theme is
    <div className="gx-ui dark pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-data-[state=overview]:opacity-100">
      {/* touch-pan-y: the contact panels still scroll with a finger on phones */}
      <div className="gx-scroll absolute inset-0 touch-pan-y overflow-y-auto overscroll-contain">
        <div className="mx-auto flex min-h-full max-w-7xl flex-col items-center justify-center gap-5 px-5 pb-8 pt-24 lg:flex-row lg:justify-between lg:gap-10 lg:px-10 lg:pb-20 lg:pt-20">
          {/* left: who + how to reach me */}
          <section className={`${live} ${glass} w-full max-w-md p-6 sm:p-7 lg:w-[clamp(300px,27vw,380px)]`}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#4cc9f0]">Contact</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              I work across data, machine learning and software. If you&apos;d like to collaborate,
              talk through an idea or ask about my work, feel free to get in touch.
            </p>

            <ul className="mt-5 space-y-2">
              {ROWS.map(({ label, value, href, Icon }) => {
                const inner = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#4cc9f0]/12 text-[#4cc9f0]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] text-white/50">{label}</span>
                      <span className="block truncate text-sm font-medium text-white">{value}</span>
                    </span>
                  </>
                );
                const row =
                  "flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5";
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className={`${row} transition-colors hover:border-[#8fd6ff]/45`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={row}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-white/70 transition-colors hover:border-[#8fd6ff]/55 hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </section>

          {/* right: the message form */}
          <div className={`${live} w-full max-w-md lg:w-[clamp(340px,31vw,440px)] lg:max-w-none`}>
            <ContactForm className={`${glass} p-6 sm:p-7`} />
          </div>

          <button
            type="button"
            onClick={back}
            className={`${live} inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060a16]/60 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-white/70 backdrop-blur-sm transition-colors hover:border-[#8fd6ff]/55 hover:text-white lg:absolute lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2`}
          >
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            BACK TO THE GALAXY
          </button>
        </div>
      </div>
      {/* small screens: panels scroll, so fade them out beneath the nav bar */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,#03040a_35%,transparent)] lg:hidden"
      />
    </div>
  );
}

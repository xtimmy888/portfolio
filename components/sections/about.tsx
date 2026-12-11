import Image from "next/image";
import { GraduationCap, MapPin, CalendarDays } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { education } from "@/data/education";
import { GithubStats } from "@/components/github-stats";

/** About page heading. */
const HEADING = "From big questions to working code";

/** About page bio: one string per paragraph. Edit freely. */
const BIO = [
  "Physics got me asking the big questions early: what’s really inside an atom, why the universe follows equations, and whether quantum mechanics could change how we compute. Then AI added one more: could a machine learn to answer them itself? That curiosity led me to a joint degree in Computer Science and Physics at Memorial University, and it still drives how I work: if something doesn’t make sense yet, I take it apart, build it, and test it until it does.",
  "Along the way, the questions turned into tools. Physics taught me to model systems and distrust results that look too good; computer science gave me the means to build those models and test them on real data. Today that means Python, SQL and machine learning, on problems where the answer has to hold up.",
  "That’s taken me into research labs, applying machine learning to scientific simulations and running experiments on supercomputers, and into a student quant team, building on real financial data. I’m just as much a builder as a data person: I love creating software end to end, from APIs and databases to the interfaces people use, this site included.",
  "The physicist in me still shows up in the details: inputs have units, models have assumptions, and every result gets a sanity check. And the curiosity that started it all? It never switched off.",
];

const FOCUS_AREAS = [
  "Data Pipelines & Quality",
  "Applied Machine Learning",
  "Data Analysis & Visualization",
  "Software Development",
  "Scientific Computing",
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title={HEADING}
      />

      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <Image
              src="/me.jpg"
              alt="Tahmid Zalal (Tim)"
              width={176}
              height={234}
              priority
              className="shrink-0 rounded-2xl border border-border object-cover shadow-[0_14px_54px_-14px_color-mix(in_oklab,var(--accent)_60%,transparent)]"
            />
            <div className="space-y-4 text-base leading-relaxed text-muted">
              {BIO.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-3 font-mono text-sm text-accent">Focus areas</p>
            <div className="flex flex-wrap gap-2">
              {FOCUS_AREAS.map((area) => (
                <Badge key={area} className="text-foreground">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="space-y-5 lg:col-span-2" delay={0.1}>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-accent">
                <GraduationCap className="h-5 w-5" />
              </span>
              <p className="font-mono text-sm text-accent">Education</p>
            </div>

            <h3 className="mt-4 text-lg font-semibold">{education.school}</h3>
            <p className="mt-1 text-sm text-muted">{education.degree}</p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-accent" />
                Graduated {education.graduation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                {education.location}
              </span>
            </div>

            <div className="mt-5 border-t border-border pt-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted">
                Relevant coursework
              </p>
              <div className="flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <Badge key={course}>{course}</Badge>
                ))}
              </div>
            </div>

            {/* earlier qualification, laid out like the university above */}
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="text-lg font-semibold">{education.prior.title}</h3>
              <p className="mt-1 text-sm text-muted">{education.prior.issuer}</p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-accent" />
                  Graduated {education.prior.graduation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-accent" />
                  {education.prior.location}
                </span>
              </div>

              <p className="mb-3 mt-5 text-xs font-medium uppercase tracking-wide text-muted">
                Results
              </p>
              <div className="flex flex-wrap gap-1.5">
                {education.prior.subjects.map((subject) => (
                  <Badge key={subject}>
                    <span className="mr-1 font-semibold text-accent">
                      {education.prior.grade}
                    </span>
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <GithubStats />
        </Reveal>
      </div>
    </Section>
  );
}

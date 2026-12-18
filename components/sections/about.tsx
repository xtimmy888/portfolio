import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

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
  "Full-Stack Development",
  "Scientific Computing",
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title={HEADING}
      />

      <div className="max-w-4xl">
        <Reveal>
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

      </div>
    </Section>
  );
}

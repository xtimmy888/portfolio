import {
  Atom,
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  Sigma,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { skillGroups, type SkillIcon } from "@/data/skills";

const ICONS: Record<SkillIcon, LucideIcon> = {
  Atom,
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  Sigma,
  TrendingUp,
  Users,
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="What I bring to the table"
        description="The languages, tools and know-how I use to turn ideas into working software, along with the physics and maths that shape how I think, and the people skills that help me work well in a team."
      />

      <div className="space-y-16">
        {skillGroups.map((group) => (
          <div key={group.name}>
            {/* group heading: a labelled divider so the three groups read as separate */}
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <h3 className="shrink-0 font-mono text-sm uppercase tracking-[0.2em] text-accent">
                  {group.name}
                </h3>
                <span className="h-px flex-1 bg-border" />
              </div>
              <p className="-mt-3 mb-6 text-sm text-muted">{group.description}</p>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {group.categories.map((category, i) => {
                const Icon = ICONS[category.icon];
                return (
                  <Reveal key={category.name} delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-border bg-card p-6">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-accent">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h4 className="font-semibold">{category.name}</h4>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-border bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] px-2.5 py-1.5 text-sm text-foreground/90 transition-colors hover:border-accent hover:text-accent"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

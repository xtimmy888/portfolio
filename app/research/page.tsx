import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/project-card";
import { CosmicPage } from "@/components/cosmic-page";
import { research } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research by Tahmid Zalal in scientific computing and computational chemistry: machine learning for adaptive ODE solvers and molecular dynamics on HPC.",
};

export default function ResearchPage() {
  return (
    <CosmicPage>
      <Section>
        <SectionHeading
          eyebrow="Research"
          title="Scientific research"
          description="Research assistant work at Memorial University in scientific computing and computational chemistry. Click a card to see the question, the method and what I found."
        />

        <div className="grid auto-rows-fr gap-5 sm:grid-cols-2">
          {research.map((entry, i) => (
            <Reveal key={entry.slug} className="h-full" delay={i * 0.05}>
              <ProjectCard project={entry} href={`/research/${entry.slug}`} />
            </Reveal>
          ))}
        </div>
      </Section>
    </CosmicPage>
  );
}

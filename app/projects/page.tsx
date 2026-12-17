import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";
import { CosmicPage } from "@/components/cosmic-page";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Quantitative finance, machine learning, and scientific-computing projects by Tahmid Zalal.",
};

export default function ProjectsPage() {
  return (
    <CosmicPage>
      <Section>
      <SectionHeading
        eyebrow="Projects"
        title="All projects"
        description="Software, data and research work, from full-stack features and HPC pipelines to machine learning, competitions and personal projects. Click any card to see the problem, how I solved it and what came out of it."
      />

      <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} className="h-full" delay={i * 0.05}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      </Section>
    </CosmicPage>
  );
}

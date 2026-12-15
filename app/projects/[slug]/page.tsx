import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CosmicPage } from "@/components/cosmic-page";
import { ProjectDetail } from "@/components/project-detail";
import { getProject, getProjectSlugs, projects } from "@/data/projects";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <CosmicPage>
      <ProjectDetail
        project={project}
        back={{ href: "/projects", label: "All projects" }}
        next={{ href: `/projects/${next.slug}`, title: next.title, label: "Next project" }}
      />
    </CosmicPage>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CosmicPage } from "@/components/cosmic-page";
import { ProjectDetail } from "@/components/project-detail";
import { getResearch, getResearchSlugs, research } from "@/data/research";

export function generateStaticParams() {
  return getResearchSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getResearch(slug);
  if (!entry) return { title: "Research not found" };
  return {
    title: entry.title,
    description: entry.tagline,
  };
}

export default async function ResearchEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getResearch(slug);
  if (!entry) notFound();

  const index = research.findIndex((r) => r.slug === slug);
  const next = research[(index + 1) % research.length];

  return (
    <CosmicPage>
      <ProjectDetail
        project={entry}
        back={{ href: "/research", label: "All research" }}
        next={{ href: `/research/${next.slug}`, title: next.title, label: "Next research" }}
      />
    </CosmicPage>
  );
}

import type { Metadata } from "next";
import { CosmicPage } from "@/components/cosmic-page";
import { Skills } from "@/components/sections/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical, scientific and professional skills of Tahmid Zalal: data, machine learning, full-stack development, scientific computing and more.",
};

export default function SkillsPage() {
  return (
    <CosmicPage>
      <Skills />
    </CosmicPage>
  );
}

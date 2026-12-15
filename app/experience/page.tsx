import type { Metadata } from "next";
import { CosmicPage } from "@/components/cosmic-page";
import { Experience } from "@/components/sections/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Research and development roles across quantitative finance, computational chemistry and scientific computing, with education and toolkit.",
};

export default function ExperiencePage() {
  // Passed down so the time map's "Present" bars end at the same month on server and client.
  const today = new Date();
  return (
    <CosmicPage>
      <Experience now={{ year: today.getFullYear(), month: today.getMonth() }} />
    </CosmicPage>
  );
}

export type Credential = {
  title: string;
  issuer: string;
  date?: string;
  description?: string;
  type: "award" | "certification" | "achievement";
  href?: string;
  /** Marks an example card to replace with your own content. */
  placeholder?: boolean;
};

/**
 * Awards, achievements and (later) certifications, shown on the About page.
 * To add a certification (e.g. AWS), add an entry with type: "certification".
 */
export const certifications: Credential[] = [
  {
    title: "National Canadian Medical Datathon 2026 — 2nd Place (Memorial University)",
    issuer: "National Canadian Medical Datathon",
    date: "Mar 2026",
    type: "award",
    description:
      "Placed second at Memorial with a team project: an XGBoost model on medical data, with a Flask interface to put predictions in front of users.",
  },
  {
    title: "IUGS Entrance Scholarship for Undergraduate Students",
    issuer: "Memorial University of Newfoundland",
    date: "2021–22",
    type: "award",
    description:
      "Entrance scholarship awarded by Memorial University to incoming international undergraduate students.",
  },
  {
    title: "Cambridge International A Levels — A* in Physics, Chemistry, Mathematics & IT",
    issuer: "Cambridge Assessment International Education (CAIE)",
    date: "2020",
    type: "award",
    description:
      "Top grade (A*) in all four A Level subjects: Physics, Chemistry, Mathematics and Information Technology.",
  },
];

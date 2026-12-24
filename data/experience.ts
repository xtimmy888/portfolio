export type Experience = {
  /** Anchor id for the role card (the time map links to it). */
  id: string;
  /** Short name shown on the time map bar. */
  short: string;
  role: string;
  org: string;
  orgNote?: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  /** Optional link to the related project or research page. */
  link?: { href: string; label: string };
};

export const experience: Experience[] = [
  {
    id: "mqs",
    short: "MQS Software Developer",
    role: "Software Developer",
    org: "MUN Quant Society — Data & Infrastructure Team",
    orgNote: "Student Society",
    location: "St. John's, NL",
    start: "Sep 2025",
    end: "Present",
    current: true,
    summary:
      "Work on market data, PostgreSQL and financial sentiment tools for the society's trading and backtesting platform.",
    highlights: [
      "Integrated nine technical indicators from a market data API into the Backtest Visualizer's Python engine and FastAPI backend, with safeguards against look-ahead bias and stale data.",
      "Worked with Claude Code in the terminal, having it draft a plan first and approving each change before it was applied, then verified the indicators with unit tests and against the engine's own SMA, EMA and RSI values, which matched exactly over 689 trading days.",
      "Refactored the team's PostgreSQL connector on a development branch to replace closed connections and validate rows before bulk inserts, and updated table definitions to store time-zone-aware timestamps.",
      "Fine-tuned FinBERT with PyTorch and Hugging Face for financial sentiment classification, reaching 83.5% validation accuracy, and contributed to a Python prototype that scores news articles and aggregates daily sentiment.",
    ],
    tech: [
      "Python",
      "pandas",
      "PyTorch",
      "Hugging Face Transformers",
      "NLP",
      "FastAPI",
      "PostgreSQL",
      "pytest",
      "React",
      "TypeScript",
      "Docker",
      "GitHub Actions",
      "Git",
    ],
    link: { href: "/projects/backtest-visualizer-screener-build", label: "See the Backtest Visualizer project" },
  },
  {
    id: "chemistry-ra",
    short: "Chemistry Research Assistant",
    role: "Computational Chemistry Research Assistant",
    org: "Memorial University of Newfoundland",
    orgNote: "Department of Chemistry",
    location: "St. John's, NL",
    start: "Jan 2026",
    end: "Aug 2026",
    summary:
      "Ran all-atom molecular dynamics simulations on HPC to study protein structural stability.",
    highlights: [
      "Built and ran an all-atom GROMACS molecular dynamics workflow for ubiquitin (PDB 1UBQ) on the Narval HPC cluster with a CHARMM36/TIP3P protein–water–ion system.",
      "Completed the full simulation pipeline: system preparation, energy minimization, NVT/NPT equilibration, production MD, Slurm-based HPC jobs, and checkpoint recovery.",
      "Processed trajectory outputs with Python (NumPy, pandas, Matplotlib/Seaborn) and GROMACS tools, analyzing RMSD, RMSF, and H-bond stability across 251 simulation frames.",
    ],
    tech: [
      "GROMACS",
      "Python",
      "NumPy",
      "pandas",
      "Matplotlib",
      "Seaborn",
      "Slurm",
      "Narval HPC",
      "Linux",
    ],
    link: { href: "/research/gromacs-molecular-dynamics", label: "Read the research" },
  },
  {
    id: "scientific-computing-ra",
    short: "Scientific Computing RA",
    role: "Scientific Computing Research Assistant",
    org: "Memorial University of Newfoundland",
    orgNote: "Department of Mathematics & Statistics",
    location: "St. John's, NL",
    start: "Jan 2026",
    end: "May 2026",
    summary:
      "Built an adaptive ODE solver and an ML model to predict rejected solver steps.",
    highlights: [
      "Built and validated a Python/Fortran adaptive RK45 / Dormand–Prince 5(4) ODE solver, generating 1,115,989 adaptive step attempts across 7,810 runs over scalar and coupled systems (exponential decay, logistic growth, SHO, Van der Pol, Lorenz).",
      "Engineered a leakage-free ML dataset from solver telemetry using run-level train/validation/test splits and pre-step features (step size, tolerance, state norm, slope norm, ODE parameters, problem type) to predict rejected steps without post-step error information.",
      "Trained and evaluated Logistic Regression and XGBoost reject-prediction models — the tuned XGBoost reached 0.916 PR-AUC, 90.7% precision, 73.1% recall, and 0.810 F1 — and compiled the methods and findings into a structured research-paper draft.",
    ],
    tech: [
      "Python",
      "Fortran",
      "scikit-learn",
      "XGBoost",
      "NumPy",
      "pandas",
      "Matplotlib",
    ],
    link: { href: "/research/adaptive-ode-ml", label: "Read the research" },
  },
];

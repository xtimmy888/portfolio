import type { Project } from "@/data/projects";

/**
 * Research page entries. They use the same shape as projects, so the detail
 * page layout is shared (components/project-detail.tsx).
 *
 * These started as copies of the two research entries in data/projects.ts.
 * The copies in projects.ts are left alone for now; edit each side separately.
 */
export const research: Project[] = [
  {
    slug: "adaptive-ode-ml",
    title: "Adaptive ODE Solver + ML Step Prediction",
    tagline:
      "Predicting rejected adaptive steps in an RK45 ODE solver with XGBoost.",
    category: "Scientific Computing / ML",
    period: "Jan 2026 – May 2026",
    featured: true,
    summary:
      "Built an adaptive ODE solver, mined its telemetry into a leakage-free ML dataset, and trained models to predict rejected steps before taking them.",
    problem:
      "Adaptive ODE solvers waste computation on rejected steps. Could a model predict — from information available before a step — whether that step will be rejected?",
    approach: [
      "Built and validated a Python/Fortran adaptive RK45 / Dormand–Prince 5(4) solver across scalar and coupled systems (exponential decay, logistic growth, SHO, Van der Pol, Lorenz).",
      "Generated solver telemetry: 1,115,989 adaptive step attempts across 7,810 runs.",
      "Engineered a leakage-free dataset with run-level train/val/test splits and pre-step features (step size, tolerance, state norm, slope norm, ODE parameters, problem type).",
      "Trained and tuned Logistic Regression and XGBoost reject-prediction models.",
    ],
    results: [
      "Tuned XGBoost reached 0.916 PR-AUC, 90.7% precision, 73.1% recall, and 0.810 F1 on rejected-step prediction.",
      "Compiled methods, results, and solver-policy findings into a structured research-paper draft.",
    ],
    stack: [
      "Python",
      "Fortran",
      "scikit-learn",
      "XGBoost",
      "NumPy",
      "pandas",
      "Matplotlib",
    ],
    metrics: [
      { label: "PR-AUC", value: "0.916" },
      { label: "Step attempts", value: "1.12", suffix: "M" },
      { label: "F1 score", value: "0.810" },
    ],
  },
  {
    slug: "gromacs-molecular-dynamics",
    title: "Automated Molecular Dynamics Pipeline — GROMACS, Python & HPC",
    tagline:
      "All-atom MD simulation of ubiquitin (1UBQ), turned from manual terminal work into an automated, reproducible HPC pipeline.",
    category: "Scientific Computing / HPC Automation",
    period: "Jan 2026 – Aug 2026",
    featured: true,
    summary:
      "A full molecular-dynamics workflow studying the structural stability of ubiquitin on the Narval HPC cluster, which I then automated with Python, Bash and Slurm so a run no longer depends on typing dozens of commands by hand.",
    problem:
      "Characterize the structural stability of ubiquitin through all-atom molecular dynamics. The original workflow meant manually running many GROMACS commands, editing parameter files and submitting each HPC job by hand: slow, error-prone and hard to reproduce.",
    approach: [
      "Set up a CHARMM36/TIP3P protein–water–ion system for ubiquitin (PDB 1UBQ), with PME electrostatics.",
      "Ran the full pipeline on the Narval HPC cluster: preparation, energy minimization, NVT/NPT equilibration and production MD via Slurm, with checkpoint recovery.",
      "Automated system preparation (pdb2gmx, editconf, solvate, grompp, genion) from a Python/Jupyter workflow with centralized configuration and reusable helpers that run commands, wrap GROMACS calls and check required input files before each step.",
      "Generated the .mdp parameter files for every stage (ions, minimization, NVT, NPT, production) from code, so every run uses consistent settings.",
      "Chained the HPC stages with Slurm job dependencies (sbatch --dependency=afterok), so each stage starts only after the previous one succeeds.",
      "Explored interactive selection in Jupyter (prompts and option menus) so researchers keep control of scientific choices such as force field, water model and ion groups, instead of having them hard-coded.",
      "Analyzed trajectories with Python (NumPy, pandas, Matplotlib/Seaborn) and GROMACS tools.",
    ],
    results: [
      "Quantified RMSD, RMSF, and H-bond stability trends across 251 simulation frames.",
      "Turned a manual, command-by-command process into a structured, dependency-driven pipeline that is easier to rerun and reproduce.",
      "Produced a reproducible MD workflow reusable for further computational-chemistry research.",
    ],
    stack: [
      "GROMACS",
      "Python",
      "Jupyter",
      "Bash",
      "Slurm",
      "NumPy",
      "pandas",
      "Matplotlib",
      "Seaborn",
      "Linux",
      "Narval HPC",
    ],
    metrics: [
      { label: "Trajectory frames", value: "251" },
      { label: "Protein (PDB)", value: "1UBQ" },
      { label: "Chained HPC stages", value: "4" },
    ],
  },
];

export function getResearch(slug: string): Project | undefined {
  return research.find((r) => r.slug === slug);
}

export function getResearchSlugs(): string[] {
  return research.map((r) => r.slug);
}

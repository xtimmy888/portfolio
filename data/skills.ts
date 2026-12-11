/**
 * Skills page content: groups (shown top to bottom), each with categories
 * (cards). To add a skill, add a string to the right category's list.
 * Icon names are lucide-react icons, resolved in components/sections/skills.tsx.
 */
export type SkillIcon =
  | "Code2"
  | "Database"
  | "Brain"
  | "BarChart3"
  | "Layers"
  | "Cloud"
  | "Cpu"
  | "Atom"
  | "Sigma"
  | "TrendingUp"
  | "Users"
  | "MessageSquare";

export type SkillCategory = {
  name: string;
  icon: SkillIcon;
  skills: string[];
};

export type SkillGroup = {
  name: string;
  description: string;
  categories: SkillCategory[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Technical",
    description: "Computer science: data, machine learning and software development.",
    categories: [
      {
        name: "Programming Languages",
        icon: "Code2",
        skills: [
          "Python",
          "SQL",
          "TypeScript",
          "JavaScript",
          "Java",
          "C",
          "Fortran",
          "Bash",
          "HTML",
          "CSS",
        ],
      },
      {
        name: "Data Engineering & Databases",
        icon: "Database",
        skills: [
          "PostgreSQL",
          "pandas",
          "NumPy",
          "Data pipelines (ETL)",
          "Data cleaning & validation",
          "Data ingestion from REST APIs",
          "Time-series data",
          "Parquet",
          "Relational data modelling",
        ],
      },
      {
        name: "Machine Learning & AI",
        icon: "Brain",
        skills: [
          "scikit-learn",
          "XGBoost",
          "PyTorch",
          "Hugging Face Transformers",
          "TensorFlow / Keras",
          "NLP & text classification",
          "Feature engineering",
          "Model evaluation (PR-AUC, precision / recall)",
          "Leakage-safe validation",
          "Class imbalance (SMOTE)",
          "Hyperparameter tuning",
          "Clustering (k-means)",
          "Neural networks from scratch",
          "IBM watsonx",
        ],
      },
      {
        name: "Data Analysis & Visualization",
        icon: "BarChart3",
        skills: [
          "Matplotlib",
          "Seaborn",
          "Plotly",
          "Jupyter",
          "Streamlit",
          "Exploratory data analysis",
          "Statistical analysis",
        ],
      },
      {
        name: "Full-Stack & Software Development",
        icon: "Layers",
        skills: [
          "React",
          "Next.js",
          "Node.js",
          "Tailwind CSS",
          "Three.js",
          "TanStack Query",
          "Vite",
          "FastAPI",
          "Flask",
          "REST API design",
          "Testing (pytest, Vitest)",
          "Object-oriented programming",
          "Data structures & algorithms",
        ],
      },
      {
        name: "DevOps, Cloud & Tools",
        icon: "Cloud",
        skills: [
          "Git & GitHub",
          "GitHub Actions (CI)",
          "Docker",
          "Linux / WSL",
          "AWS (EC2)",
          "Vercel",
          "Ruff",
          "AI coding tools (Claude Code, Codex)",
        ],
      },
    ],
  },
  {
    name: "Science & Mathematics",
    description: "Physics, mathematics and scientific computing from the other half of my degree.",
    categories: [
      {
        name: "Scientific Computing & HPC",
        icon: "Cpu",
        skills: [
          "HPC clusters (Narval, Trillium)",
          "Slurm job scheduling",
          "GROMACS",
          "Molecular dynamics",
          "Numerical methods",
          "ODE solvers (RK45 / Dormand–Prince)",
          "Simulation & modelling",
          "Scientific workflow automation",
        ],
      },
      {
        name: "Physics",
        icon: "Atom",
        skills: [
          "Classical mechanics",
          "Quantum physics",
          "Electromagnetism",
          "Thermal physics",
          "Fluids & thermodynamics",
          "Modern & subatomic physics",
          "Computational physics",
        ],
      },
      {
        name: "Mathematics & Statistics",
        icon: "Sigma",
        skills: [
          "Linear algebra",
          "Multivariable & vector calculus",
          "Ordinary differential equations",
          "Statistics & probability",
          "Logic for computer science",
        ],
      },
      {
        name: "Quantitative Finance",
        icon: "TrendingUp",
        skills: [
          "Strategy backtesting",
          "Technical indicators",
          "Risk-adjusted metrics (Sharpe ratio)",
          "Financial market data",
          "Financial sentiment analysis",
        ],
      },
    ],
  },
  {
    name: "Professional",
    description: "How I work with people and get things done.",
    categories: [
      {
        name: "Collaboration & Delivery",
        icon: "Users",
        skills: [
          "Teamwork in shared codebases",
          "Code review & pull requests",
          "Problem solving & debugging",
          "Working under deadlines (hackathons, datathons)",
          "Self-directed learning",
          "Cross-disciplinary thinking",
        ],
      },
      {
        name: "Communication",
        icon: "MessageSquare",
        skills: [
          "Technical writing & documentation",
          "Research & scientific writing",
          "Presenting & pitching ideas",
          "Explaining technical results to non-experts",
          "User & stakeholder interviews",
        ],
      },
    ],
  },
];

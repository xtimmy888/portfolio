export type ProjectMetric = {
  label: string;
  /** Numeric strings (e.g. "0.916", "251") animate; others render as-is. */
  value: string;
  prefix?: string;
  suffix?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  type: "github" | "demo" | "paper" | "external";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  period: string;
  featured: boolean;
  /** Short text for cards. */
  summary: string;
  problem: string;
  approach: string[];
  results: string[];
  stack: string[];
  metrics?: ProjectMetric[];
  links?: ProjectLink[];
};

import { profile } from "@/data/profile";

const githubProfile = profile.socials.github;

export const projects: Project[] = [
  {
    slug: "backtest-visualizer-screener-build",
    title: "MQS Backtest Visualizer — Stock Screener & No-Code Strategy Builder",
    tagline:
      "Full-stack features for the Quant Society's web app: a live Stock Screener and the backend for building strategies without code.",
    category: "Full-Stack / Data Engineering",
    period: "Oct 2026 – Nov 2026",
    featured: true,
    summary:
      "Built features end to end in the MUN Quant Society's Backtest Visualizer, a React + FastAPI web app that lets members run backtests and read the results without touching the trading code.",
    problem:
      "Members wanted to screen stocks and build trading strategies from the browser. That needed live market data the app didn't serve yet, indicators the engine and the chart would agree on, and saved strategies that actually traded the tickers their author picked (every saved strategy was stuck on AAPL and MSFT).",
    approach: [
      "Stock Screener (frontend): built the page on the dashboard watchlist in React and TypeScript, with a watchlist table, a details panel and a trend chart, using TanStack Query for data fetching and Vitest tests for the page, the data model and the API layer.",
      "Stock Screener (backend): added a FastAPI market-data endpoint that serves live quotes from the Financial Modeling Prep (FMP) API, with its own unit tests.",
      "Strategy Builder indicators: taught the backtest engine to read nine technical indicators (SMA, EMA, RSI, ADX and more) from FMP, with long histories fetched in chunks, a warm-up window so values settle, and stale or missing days skipped instead of traded on.",
      "Strategy Builder chart: added endpoints that serve indicator lines and the list of supported indicators to the Build chart, sign-in protected and cached, with clear 404/422/503 errors.",
      "Saved strategies: let a strategy trade the tickers its author chose. Tickers are normalized, checked against FMP's symbol lookup before anything is stored, and an unknown symbol returns one readable error.",
    ],
    results: [
      "Indicator values matched the engine's own SMA, EMA and RSI exactly on real NVDA data (689 days), and the chart line matched what a live backtest traded on (437 days).",
      "Added 60+ backend unit tests across the features, with the full suite (1,470 tests) passing in CI's configuration.",
      "Shipped a working Stock Screener in the app's dashboard.",
    ],
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Vitest",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pytest",
      "FMP API",
    ],
    metrics: [
      { label: "Technical indicators", value: "9" },
      { label: "New backend tests", value: "60", suffix: "+" },
      { label: "Days matched exactly", value: "689" },
    ],
    links: [
      {
        label: "Backend",
        href: "https://github.com/MUNQuantSociety/mqs-backtest-visualizer",
        type: "github",
      },
      {
        label: "Frontend",
        href: "https://github.com/MUNQuantSociety/Backtest_Visualiser_FE",
        type: "github",
      },
    ],
  },
  {
    slug: "quant-backtesting-engine",
    title: "Quant Backtesting Engine",
    tagline:
      "A reproducible Python engine for simulating and scoring trading strategies.",
    category: "Quantitative Finance",
    period: "Sep 2025 – Present",
    featured: true,
    summary:
      "Modular backtesting engine that makes new trading strategies plug-and-play, with realistic costs, risk controls, and consistent reporting.",
    problem:
      "Strategy ideas at the Quant Society were hard to compare — ad-hoc scripts, inconsistent metrics, and slow setup made results unreliable and tough to reproduce.",
    approach: [
      "Implemented a modular engine (pandas, NumPy) separating signal generation, position sizing, and P&L so new strategies plug in through shared data pipelines.",
      "Modeled realistic transaction costs and risk constraints — position & cash limits, volatility targets, and exposure checks.",
      "Produced comparable metrics (returns, volatility, Sharpe, max drawdown, turnover) with Matplotlib visualizations and SQL/PostgreSQL storage.",
      "Containerized with Docker and automated checks with GitHub Actions for reproducible runs across the team.",
    ],
    results: [
      "Cut new-strategy setup time from 1–2 hours to under 1 hour.",
      "Standardized strategy evaluation so results are directly comparable and reproducible.",
    ],
    stack: [
      "Python",
      "pandas",
      "NumPy",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "Matplotlib",
    ],
    metrics: [
      { label: "Setup time", value: "60", suffix: " min", prefix: "<" },
      { label: "Tracked metrics", value: "5", suffix: "+" },
    ],
    links: [{ label: "GitHub", href: githubProfile, type: "github" }],
  },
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
  {
    slug: "sentiment-nlp-pipeline",
    title: "Market Sentiment NLP Pipeline",
    tagline:
      "Turns finance news & social posts into per-ticker daily sentiment scores.",
    category: "NLP / Data Engineering",
    period: "Sep 2025 – Nov 2025",
    featured: true,
    summary:
      "An NLP pipeline that converts unstructured finance news and social posts into a structured daily sentiment signal for quant models.",
    problem:
      "Quant models needed a clean, structured sentiment signal derived from noisy, unstructured news and social-media text.",
    approach: [
      "Built a Python NLP pipeline ingesting finance news/social posts via web APIs, with pandas and text-cleaning steps.",
      "Converted text into per-ticker daily sentiment scores aligned to market data.",
      "Logged sentiment alongside price in SQL / time-series storage (version-controlled with Git) for fast joins, visualization, and backtests across many tickers.",
    ],
    results: [
      "Delivered a reusable daily sentiment feed consumed by downstream quant models.",
      "Enabled multi-ticker backtests that join sentiment with price history.",
    ],
    stack: ["Python", "pandas", "NLP", "Web APIs", "SQL", "Git"],
    metrics: [
      { label: "Refresh cadence", value: "Daily" },
      { label: "Signal", value: "Per-ticker" },
    ],
  },
  {
    slug: "rpmc-quant-portfolio",
    title: "Rotman Portfolio Management Competition",
    tagline:
      "Strategy research and backtesting for a national student portfolio competition.",
    category: "Quantitative Finance",
    period: "Nov 2025 – Mar 2026",
    featured: false,
    summary:
      "Contributed financial analysis and trading-strategy research to our team's entry, backtesting strategies across stocks to find the best risk-adjusted returns.",
    problem:
      "Before committing to a strategy, the team needed evidence of which ideas held up on historical data once risk was taken into account, not just which ones had the highest raw returns.",
    approach: [
      "Analyzed stocks and candidate trading strategies for the team's portfolio.",
      "Backtested strategies on historical stock data to see how each would have performed.",
      "Compared strategies on risk-adjusted performance, tuning toward the strongest Sharpe ratio rather than the highest raw return.",
    ],
    results: [
      "Gave the team a like-for-like, risk-adjusted comparison of strategies to inform portfolio decisions.",
      "Worked through the full strategy loop over five months: idea, backtest, evaluation and decision.",
    ],
    stack: ["Python", "pandas", "NumPy"],
  },
  {
    slug: "medical-datathon-2026",
    title: "Cardiac Triage Risk Predictor — National Canadian Medical Datathon 2026",
    tagline:
      "2nd place at Memorial: an explainable XGBoost heart-disease risk model with a clinician-facing web app, built in a weekend.",
    category: "Machine Learning / Healthcare",
    period: "Mar 2026",
    featured: false,
    summary:
      "A weekend team project on cardiac triage: an XGBoost model that estimates heart-disease risk from routine screening data, explained with SHAP and served through a Flask web app. I worked on training the model and designed and built the app's interface. We placed 2nd at Memorial.",
    problem:
      "Millions of Canadians have no family doctor, heart disease is the country's leading cause of death, and costly cardiac tests are often ordered for people who turn out not to need them. Our question: which screening features carry the most predictive value, so that cheap, immediate checks can help decide who needs the expensive, slower tests?",
    approach: [
      "Worked directly on the model: trained and tuned an XGBoost classifier (tree depth, learning rate, subsampling and regularization) on the UCI Cleveland heart disease dataset (297 patients, 13 clinical features) to predict whether heart disease is present, and retrained the final model that the app serves.",
      "Evaluated the model on a held-out test set and with 10-fold cross-validation, using accuracy, ROC-AUC and F1, and as a team used SHAP to show which features drive each prediction.",
      "Paired each feature with its cost and how long its result takes, to propose a staged screening process that starts with cheap, immediate checks before stress tests and imaging.",
      "Served the model through a Flask API that takes a patient's inputs and returns a prediction.",
      "Designed and built the web interface clinicians would use. I grouped the inputs into clinical sections (patient details, exercise and stress test findings), replaced free-text fields with button selectors, added a panel explaining each feature, and wrote the stylesheet.",
      "Also extended the Flask API to return an estimated risk percentage (the model's predicted probability) instead of only a yes/no answer, and showed it on the results screen.",
    ],
    results: [
      "Placed 2nd at the Memorial University site.",
      "The model reached 83.3% accuracy and 0.94 ROC-AUC on the held-out test set, with 84.5% mean accuracy across 10-fold cross-validation.",
      "The strongest predictors were the thallium stress test result, chest pain type and the number of blocked major vessels.",
      "Delivered a working demo: enter a patient's screening data in the browser and get a risk estimate back.",
    ],
    stack: ["Python", "XGBoost", "scikit-learn", "SHAP", "pandas", "Flask", "HTML", "CSS"],
    metrics: [
      { label: "Placement at MUN", value: "2nd" },
      { label: "Test ROC-AUC", value: "0.94" },
      { label: "Test accuracy", value: "83.3", suffix: "%" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/xtimmy888/MedDataHackthon", type: "github" },
    ],
  },
  {
    slug: "stormbridge-nl",
    title: "StormBridge NL — AI Storm Response Coordinator (IBM watsonx Hackathon)",
    tagline:
      "An agentic AI prototype that turns storm alerts and site data into a risk-ranked action plan for Newfoundland and Labrador's ports, power grid and mines.",
    category: "AI / Decision Support",
    period: "May 2026",
    featured: false,
    summary:
      "Built with a team over a weekend at the IBM × Memorial watsonx Hackathon: a Streamlit app that scores storm risk across NL industrial sites, ranks the response tasks, drafts a manager brief with IBM watsonx.ai and hands approved plans to watsonx Orchestrate. I built the dashboard and rewrote the risk engine.",
    problem:
      "When a major storm hits Newfoundland and Labrador, port, utility and mining operators have to piece together weather alerts, site status, crews, equipment and supply delays from separate sources. The hackathon asked for a watsonx-powered solution to a real NL industry problem. Ours answers: which sites and tasks need action first, and who is available to do them?",
    approach: [
      "Rewrote the risk engine as a transparent five-factor score for every task: weather severity (30%), site criticality (25%), task priority (25%), exposure (15%, from road access and helicopter pad availability) and resource gap (5%, from crew and equipment availability). Tasks are ranked Critical, High, Medium or Low, and each factor's contribution is kept so every score can be explained.",
      "Built the Streamlit dashboard as six tabs that follow the demo flow: Storm Alert, Sites at Risk, Action Queue, Crews & Equipment, Manager Brief and Human Approval. Added a scenario selector (moderate storm, severe storm, recovery), weather cards for each sector and a Plotly chart breaking down each risk score.",
      "Wired the team's synthetic datasets into the app: real NL sites such as the St. John's Container Terminal, Muskrat Falls and Voisey's Bay, with crews, equipment, tasks, weather alerts and supply delays for each scenario.",
      "Wrote the manager brief generator, which feeds the top risks into a prompt for IBM watsonx.ai and falls back to a template brief on any error, so the live demo never breaks.",
      "Teammates connected watsonx.ai, wrote the prompt wording and the datasets, and built the watsonx Orchestrate handoff that receives the plan only after a person approves it.",
    ],
    results: [
      "Delivered a working end-to-end demo: storm alert → risk-ranked action queue → AI-drafted manager brief → human approval → Orchestrate handoff.",
      "Made every risk score explainable: the dashboard shows how much each factor contributed.",
      "Kept people in control: nothing is acted on until a manager approves it.",
    ],
    stack: ["Python", "Streamlit", "pandas", "Plotly", "IBM watsonx.ai", "IBM watsonx Orchestrate"],
    metrics: [
      { label: "Risk factors", value: "5" },
      { label: "Dashboard tabs", value: "6" },
      { label: "Storm scenarios", value: "3" },
    ],
  },
  {
    slug: "car-insurance-claim-prediction",
    title: "Car Insurance Claim Prediction",
    tagline:
      "Predicting which policyholders file a claim, from messy real-world data to four compared models.",
    category: "Machine Learning",
    period: "Jul 2025",
    featured: false,
    summary:
      "A personal project with a friend: cleaned a ~10,000-row car insurance dataset, handled a 75/25 class imbalance, and compared KNN, SVM, a neural network and a random forest for predicting claims.",
    problem:
      "Given a policyholder's profile (age, income, driving record, car value, past claims), predict whether they will file a claim. The data was messy (dollar amounts stored as text, missing values, outliers) and only about a quarter of policyholders had claimed.",
    approach: [
      "Cleaned the data: converted currency text to numbers, filled missing values (mean for numeric columns, sampling from the observed distribution for occupation), removed about 1,000 outliers, and turned past-claim amounts into a claimed / not-claimed flag.",
      "One-hot encoded the categorical features and split the data with stratification so the test set kept the real class balance.",
      "Balanced only the training set with SMOTE oversampling, then standardized the features.",
      "Tuned KNN and SVM with grid search, and trained a Keras neural network (two dense layers with dropout) and a random forest for comparison.",
      "Evaluated each model with confusion matrices and per-class precision and recall, not just accuracy.",
    ],
    results: [
      "The neural network did best at 79% accuracy, ahead of SVM (74%) and KNN (72%).",
      "Per-class metrics showed the real difficulty: claims were caught far less reliably than non-claims (F1 of 0.49 vs 0.86), which overall accuracy alone would have hidden.",
    ],
    stack: [
      "Python",
      "pandas",
      "scikit-learn",
      "imbalanced-learn",
      "TensorFlow / Keras",
      "Matplotlib",
      "Seaborn",
    ],
    metrics: [
      { label: "Best accuracy (neural network)", value: "79", suffix: "%" },
      { label: "Models compared", value: "4" },
      { label: "Policyholders", value: "10", suffix: "k" },
    ],
  },
  {
    slug: "iris-flowers-ml",
    title: "Iris Flower Classification — KNN, K-Means & a Neural Network from Scratch",
    tagline:
      "Classic ML on the Iris dataset, including a neural network written by hand in NumPy.",
    category: "Machine Learning",
    period: "May 2025",
    featured: false,
    summary:
      "A personal project with a friend to learn ML fundamentals properly: a tuned KNN classifier, k-means clustering, and a three-layer neural network built from scratch with hand-written backpropagation.",
    problem:
      "Use a small, well-understood dataset to learn how classification, clustering and neural networks actually work, rather than only calling library functions.",
    approach: [
      "Split the data with stratification, standardized the features, and trained a KNN classifier, then tuned it with grid search.",
      "Clustered the flowers with k-means and used the elbow method to choose the number of clusters, which came out as 3, matching the three species.",
      "Built a three-layer neural network in NumPy from scratch: forward pass with ReLU and a numerically stable softmax, backpropagation written by hand, and gradient-descent training.",
    ],
    results: [
      "KNN went from 93.3% to 96.7% test accuracy after tuning.",
      "The from-scratch neural network also reached 96.7% test accuracy.",
    ],
    stack: ["Python", "NumPy", "pandas", "scikit-learn", "Matplotlib"],
    metrics: [
      { label: "Test accuracy", value: "96.7", suffix: "%" },
      { label: "Layers built by hand", value: "3" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/xtimmy888/Machine-learning-iris-flowers",
        type: "github",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

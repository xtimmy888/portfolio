export type Course = {
  /** Course code, e.g. "COMP 3202". */
  code: string;
  title: string;
  /** What the course covers, summarised in my own words from the MUN University Calendar. */
  summary: string;
  topics: string[];
  /** Shown in the short coursework list on the About page. */
  highlight?: boolean;
};

export type CourseGroup = {
  subject: string;
  courses: Course[];
};

/**
 * Every Computer Science, Physics and Mathematics course in the degree.
 * Shown on the Experience page grouped by subject, without dates; click a
 * course to open its details.
 */
const courseGroups: CourseGroup[] = [
  {
    subject: "Computer Science",
    courses: [
      {
        code: "COMP 1001",
        title: "Introduction to Programming",
        summary:
          "Programming from the ground up in Python: core data structures, searching and sorting, simple recursion, and working with files and errors.",
        topics: ["Python", "Data structures", "Searching & sorting", "Recursion", "File I/O", "Exceptions"],
      },
      {
        code: "COMP 1002",
        title: "Introduction to Logic for Computer Scientists",
        summary:
          "The mathematical groundwork for computing: formal logic, sets, counting and modular arithmetic, taught through computing examples.",
        topics: ["Propositional logic", "Predicate logic", "Sets", "Counting", "Modular arithmetic", "Proofs"],
      },
      {
        code: "COMP 1003",
        title: "Foundations of Computing Systems",
        summary:
          "A broad first look at the core ideas of computer science: algorithms and data structures, the theory of computing, how machines are built, and how the field developed.",
        topics: ["Algorithms", "Data structures", "Theory of computing", "Machine architecture"],
      },
      {
        code: "COMP 2001",
        title: "Object-Oriented Programming and Human-Computer Interaction",
        summary:
          "Object-oriented design and programming, event-driven code and user interfaces, along with reasoning about program correctness and simple refactoring.",
        topics: ["Object-oriented design", "Event-driven programming", "User interfaces", "Program correctness", "Refactoring"],
      },
      {
        code: "COMP 2002",
        title: "Data Structures and Algorithms",
        summary:
          "Problem-driven study of the fundamental data structures and algorithm design techniques, from designing an efficient algorithm to implementing it well.",
        topics: ["Data structures", "Algorithm design", "Complexity analysis", "Problem solving"],
        highlight: true,
      },
      {
        code: "COMP 2003",
        title: "Computer Architecture",
        summary:
          "How computers work underneath the code: digital logic, instruction sets, machine instructions, and how high-level programs are translated down to them.",
        topics: ["Digital logic", "Instruction sets", "Machine code", "Compilation"],
        highlight: true,
      },
      {
        code: "COMP 2004",
        title: "Introduction to Operating Systems",
        summary:
          "How an operating system sits between programs and hardware: its layered structure, processes and threads, scheduling, synchronization and memory.",
        topics: ["Processes & threads", "Scheduling", "Concurrency", "Synchronization", "Memory management", "C"],
        highlight: true,
      },
      {
        code: "COMP 2005",
        title: "Software Engineering",
        summary:
          "How software gets built as a team: process models, project management, requirements, and the analysis and design of systems, with a group project.",
        topics: ["Process models", "Requirements", "Use cases", "UML design", "Project management", "Teamwork"],
        highlight: true,
      },
      {
        code: "COMP 2006",
        title: "Computer Networking",
        summary: "How the Internet works at the protocol level, and how to write programs that talk over a network.",
        topics: ["Internet protocols", "Network programming", "Sockets", "Client-server"],
      },
      {
        code: "COMP 2007",
        title: "Introduction to Information Management",
        summary:
          "Managing large amounts of data: database systems, storing and retrieving information, and the security and privacy issues that come with it.",
        topics: ["Databases", "Data modelling", "SQL", "Data security", "Privacy"],
        highlight: true,
      },
      {
        code: "COMP 2008",
        title: "Social Issues and Professional Practice",
        summary:
          "The ethical and social questions computing raises, explored through case studies of how technical and ethical choices interact.",
        topics: ["Computing ethics", "Social impact", "Professional practice", "Case studies"],
      },
      {
        code: "COMP 3200",
        title: "Algorithmic Techniques for Artificial Intelligence",
        summary:
          "The algorithms and data structures behind intelligent software: search, reasoning and learning for problem-solving agents.",
        topics: ["Search algorithms", "Game-playing AI", "Reasoning", "Learning", "Intelligent agents"],
        highlight: true,
      },
      {
        code: "COMP 3202",
        title: "Introduction to Machine Learning",
        summary:
          "The foundations of machine learning: regression and classification, choosing and evaluating models, and methods such as random forests, support vector machines and hidden Markov models.",
        topics: ["Regression", "Classification", "Model selection", "Model evaluation", "Random forests", "SVMs"],
        highlight: true,
      },
      {
        code: "COMP 3301",
        title: "Visual Computing and Applications",
        summary:
          "An introduction to computer vision, graphics and visualization: how images are generated, processed and analysed.",
        topics: ["Computer vision", "Image processing", "Image analysis", "Computer graphics", "Visualization"],
        highlight: true,
      },
      {
        code: "COMP 3401",
        title: "Introduction to Data Mining",
        summary:
          "Finding useful patterns in data: the data mining and knowledge discovery process, and how to design and evaluate simple data mining applications.",
        topics: ["Data mining", "Knowledge discovery", "Pattern finding", "Evaluation"],
        highlight: true,
      },
      {
        code: "COMP 4304",
        title: "Data Visualization",
        summary:
          "Designing interactive data visualizations in code: selecting and analysing data, building dynamic visuals, and publishing interactive web-based work.",
        topics: ["Interactive visualization", "Visual design", "Python libraries", "Maps", "Dashboards"],
        highlight: true,
      },
    ],
  },
  {
    subject: "Physics",
    courses: [
      {
        code: "PHYS 1050",
        title: "General Physics I: Mechanics",
        summary:
          "Calculus-based mechanics with a strong focus on problem solving: motion in one and two dimensions, forces, energy, momentum, rotation and oscillations.",
        topics: ["Kinematics", "Newton's laws", "Energy", "Momentum", "Rotation"],
      },
      {
        code: "PHYS 1051",
        title: "General Physics II: Oscillations, Waves, Electromagnetism",
        summary: "Calculus-based follow-on covering oscillations, waves, electric and magnetic fields, circuits and electromagnetic waves.",
        topics: ["Oscillations", "Waves", "Electric fields", "Magnetic fields", "Circuits"],
      },
      {
        code: "PHYS 2053",
        title: "Fluids and Thermodynamics",
        summary:
          "Fluids at rest and in motion, then heat as molecular motion: the laws of thermodynamics, entropy, and how heat engines and refrigerators work.",
        topics: ["Fluid dynamics", "Kinetic theory", "Laws of thermodynamics", "Entropy", "Heat engines"],
      },
      {
        code: "PHYS 2055",
        title: "Electricity and Magnetism II",
        summary:
          "Capacitors, DC and AC circuits, electromagnetic waves, and wave and geometric optics, with hands-on circuit labs.",
        topics: ["Capacitance", "DC & AC circuits", "Electromagnetic waves", "Optics", "Lab work"],
      },
      {
        code: "PHYS 2400",
        title: "Subatomic Physics",
        summary:
          "The physics of nuclei and particles: classifying subatomic particles, nuclear models, radioactive dating, fission and fusion, and applications from energy to medical physics.",
        topics: ["Particle physics", "Nuclear models", "Radioactivity", "Fission & fusion", "Accelerators"],
      },
      {
        code: "PHYS 2750",
        title: "Modern Physics",
        summary:
          "Special relativity and the start of quantum physics, through the experiments that led to them: wave-particle duality, tunnelling, atoms, nuclei and elementary particles.",
        topics: ["Special relativity", "Wave-particle duality", "Quantum tunnelling", "Atomic structure"],
      },
      {
        code: "PHYS 2820",
        title: "Computational Mechanics",
        summary:
          "Solving Newtonian mechanics problems with numerical methods (differentiation, integration, differential equations and data analysis), written as working programs.",
        topics: ["Numerical methods", "ODE solvers", "Numerical integration", "Data analysis", "Programming"],
      },
      {
        code: "PHYS 3220",
        title: "Classical Mechanics I",
        summary:
          "Intermediate mechanics with vector methods: Newton's laws, motion with air resistance, variable-mass systems, angular momentum, energy and Lagrangian dynamics.",
        topics: ["Newtonian mechanics", "Air resistance", "Angular momentum", "Lagrangian mechanics"],
      },
      {
        code: "PHYS 3400",
        title: "Thermal Physics",
        summary:
          "How large-scale heat behaviour comes from microscopic states, joining thermodynamics with statistical mechanics: entropy, free energy, the partition function and quantum statistics.",
        topics: ["Statistical mechanics", "Entropy", "Free energy", "Partition function", "Quantum statistics"],
      },
      {
        code: "PHYS 3500",
        title: "Electromagnetic Fields I",
        summary:
          "Static electric and magnetic fields treated with vector calculus: Gauss's law, potentials, boundary-value problems, dielectrics and Maxwell's equations.",
        topics: ["Electrostatics", "Magnetostatics", "Gauss's law", "Boundary-value problems", "Maxwell's equations"],
      },
      {
        code: "PHYS 3750",
        title: "Quantum Physics I",
        summary:
          "An introduction to quantum mechanics with the wave function and the Schrödinger equation, applied to one-dimensional systems and the hydrogen atom.",
        topics: ["Wave functions", "Schrödinger equation", "1D quantum systems", "Hydrogen atom"],
        highlight: true,
      },
      {
        code: "PHYS 3800",
        title: "Computational Physics",
        summary:
          "Project-based numerical physics: writing and compiling C or Fortran programs on Unix to solve physics problems, with Python for analysis and LaTeX write-ups.",
        topics: ["Fortran / C", "Unix & Makefiles", "Monte Carlo", "ODE & PDE solvers", "Scientific writing"],
        highlight: true,
      },
    ],
  },
  {
    subject: "Mathematics & Statistics",
    courses: [
      {
        code: "MATH 1000",
        title: "Calculus I",
        summary:
          "Differential calculus across the common families of functions, applied to motion, rates of change, curve sketching and optimization.",
        topics: ["Limits", "Derivatives", "Related rates", "Curve sketching", "Optimization"],
      },
      {
        code: "MATH 1001",
        title: "Calculus II",
        summary:
          "Integral calculus, from Riemann sums and the Fundamental Theorem through integration techniques and improper integrals, plus first-order differential equations.",
        topics: ["Integration", "Fundamental Theorem", "Integration techniques", "First-order ODEs"],
      },
      {
        code: "MATH 2000",
        title: "Calculus III",
        summary:
          "Infinite series and the calculus of several variables, with some work in a computer algebra system.",
        topics: ["Sequences & series", "Taylor series", "Partial derivatives", "Double integrals"],
      },
      {
        code: "MATH 2050",
        title: "Linear Algebra I",
        summary: "Vectors, matrices, linear transformations and systems of linear equations, starting from Euclidean space.",
        topics: ["Vectors", "Matrices", "Linear systems", "Linear transformations", "Determinants"],
        highlight: true,
      },
      {
        code: "MATH 2260",
        title: "Ordinary Differential Equations I",
        summary:
          "First- and second-order ODEs, systems of equations and Laplace transforms, solved analytically and with computer algebra, applied to oscillations and population models.",
        topics: ["First & second-order ODEs", "Systems of ODEs", "Laplace transforms", "Modelling"],
        highlight: true,
      },
      {
        code: "MATH 3202",
        title: "Vector Calculus",
        summary:
          "Functions of several variables and vector fields, up to the integral theorems that link line, surface and volume integrals.",
        topics: ["Gradient, divergence, curl", "Multiple integrals", "Line & surface integrals", "Green's & Stokes' theorems"],
      },
      {
        code: "STAT 2550",
        title: "Statistics for Science Students",
        summary:
          "Practical statistics for scientific data: describing data, probability and common distributions, estimation, hypothesis testing and simple regression, with weekly software labs.",
        topics: ["Descriptive statistics", "Probability distributions", "Hypothesis testing", "ANOVA", "Linear regression"],
        highlight: true,
      },
    ],
  },
];

export const education = {
  school: "Memorial University of Newfoundland",
  degree: "Joint Bachelor of Science — Computer Science & Physics",
  location: "St. John's, NL",
  graduation: "April 2026",
  courseGroups,
  /** Earlier qualification, shown under the university in the Education card. */
  prior: {
    title: "Cambridge International A Levels",
    issuer: "Cambridge Assessment International Education (CAIE)",
    location: "Dhaka, Bangladesh",
    grade: "A*",
    subjects: ["Physics", "Chemistry", "Mathematics", "Information Technology"],
  },
};

/** The highlighted courses in one short list (used on the About page). */
export const coursework: string[] = courseGroups.flatMap((g) =>
  g.courses.filter((c) => c.highlight).map((c) => c.title),
);

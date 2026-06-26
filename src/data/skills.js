export const skills = [
  // Large size: JavaScript, React (Learning), HTML5, CSS3, C++, Python
  {
    name: "JavaScript",
    category: "frontend",
    size: 1.45,
    level: "core",
    description: "Core programming language for web interactivity, dynamic DOM rendering, and modern asynchronous applications.",
    usedIn: ["FocusFlow", "EcoSmart AI", "Portfolio Animations"]
  },
  {
    name: "React (Learning)",
    category: "frontend",
    size: 1.45,
    level: "learning",
    description: "Declarative component-based UI library. Currently learning state management, virtual DOM rendering, and component hooks.",
    usedIn: ["Creative Portfolio", "FocusFlow"]
  },
  {
    name: "HTML5",
    category: "frontend",
    size: 1.45,
    level: "core",
    description: "Semantic markup language defining the structural skeleton, accessibility outlines, and SEO fundamentals of pages.",
    usedIn: ["All Web Projects", "FocusFlow", "EcoSmart AI"]
  },
  {
    name: "CSS3",
    category: "frontend",
    size: 1.45,
    level: "core",
    description: "Styling sheet architecture for layouts, responsive grid/flex boxes, custom transitions, and theme design tokens.",
    usedIn: ["All Web Projects", "Creative Portfolio"]
  },
  {
    name: "C++",
    category: "programming",
    size: 1.45,
    level: "core",
    description: "High-performance systems programming language. Extensively applied in software logic and competitive programming.",
    usedIn: ["DSA Problem Solving", "Academic Projects"]
  },
  {
    name: "Python",
    category: "programming",
    size: 1.45,
    level: "core",
    description: "Versatile high-level scripting language. Used in artificial intelligence logic, automation scripts, and data pipelines.",
    usedIn: ["AI Model Scripting", "Data Science Labs"]
  },

  // Medium size: GitHub, Git, DSA, OOPM, DBMS, SQL, VS Code, Power BI (Basic), Excel (Basic)
  {
    name: "GitHub",
    category: "tools",
    size: 1.1,
    level: "core",
    description: "Cloud collaboration host for code repositories, git versioning controls, pull request reviews, and CI/CD pipelines.",
    usedIn: ["Portfolio Publishing", "Open Source Contributions"]
  },
  {
    name: "Git",
    category: "tools",
    size: 1.1,
    level: "core",
    description: "Distributed version control system to log history logs, commit logs, branch merges, and local file changes.",
    usedIn: ["Team Collaboration", "All Personal Repositories"]
  },
  {
    name: "DSA",
    category: "core",
    size: 1.1,
    level: "core",
    description: "Data Structures & Algorithms. Trees, graphs, search indices, logic maps, and runtime space/time optimization.",
    usedIn: ["LeetCode / Codeforces", "Problem Solving Practice"]
  },
  {
    name: "OOPM",
    category: "core",
    size: 1.1,
    level: "core",
    description: "Object-Oriented Programming paradigms. Code encapsulation, class architectures, inheritance, and interface contracts.",
    usedIn: ["C++ Algorithms", "Python Software Architecture"]
  },
  {
    name: "DBMS",
    category: "core",
    size: 1.1,
    level: "core",
    description: "Relational database management systems. Schema design, normalization, table structures, and transactional safety.",
    usedIn: ["SQL Labs", "EcoSmart AI database layer"]
  },
  {
    name: "SQL",
    category: "core",
    size: 1.1,
    level: "core",
    description: "Structured Query Language. Relational database queries, schema design, table joins, indexes, and transaction controls.",
    usedIn: ["SQL Labs", "DBMS Projects"]
  },
  {
    name: "VS Code",
    category: "tools",
    size: 1.1,
    level: "core",
    description: "Extensible local text editor. Equipped with shell runtimes, debugger utilities, search engines, and extension markets.",
    usedIn: ["Daily Development", "Every project file edit"]
  },
  {
    name: "Power BI (Basic)",
    category: "analytics",
    size: 1.1,
    level: "basic",
    description: "Business intelligence tool for data integration, interactive dashboard creation, and key performance metric tracking.",
    usedIn: ["Data Analysis Reports", "Academic Projects"]
  },
  {
    name: "Microsoft Excel (Basic)",
    category: "analytics",
    size: 1.1,
    level: "basic",
    description: "Spreadsheet utility for data organizing, basic formulas, pivot tables, and analytical charts.",
    usedIn: ["Academic Labs", "Resource Planning"]
  },

  // Small size: Canva
  {
    name: "Canva",
    category: "tools",
    size: 0.8,
    level: "basic",
    description: "Collaborative graphic design platform. Creating visual presentations, graphics, certificates, and portfolio layouts.",
    usedIn: ["Creative Slides", "Portfolio Design Assets"]
  }
];

export const skillCategories = [
  { id: "all", label: "All Skills", description: "A growing toolkit for building responsive interfaces, interactive experiences, and useful digital products." },
  { id: "frontend", label: "Frontend Development", description: "Building modern responsive user interfaces using HTML5, CSS3, React, and interactive frameworks." },
  { id: "programming", label: "Programming Languages", description: "Writing efficient object-oriented software, scripts, and algorithms using Python and C++." },
  { id: "tools", label: "Development Tools", description: "Managing workspace code control, asset layouts, and design workflows using Git, GitHub, VS Code, and Canva." },
  { id: "analytics", label: "Data & Analytics", description: "Analyzing data, building visual reports, dashboards, and managing datasets using Power BI and Microsoft Excel." },
  { id: "core", label: "Core Concepts", description: "Mastering deep computer science foundations including DSA, object-oriented concepts (OOPM), DBMS, and SQL queries." }
];

import focusflowImg from '../assets/images/projects/focusflow.png';
import ecoosImg from '../assets/images/projects/ecoos.png';
import dsaImg from '../assets/images/projects/dsa.png';

export const projects = [
  {
    id: "01",
    title: "ECOSMART AI",
    description: "A carbon tracking operating system. Computes monthly footprint emissions based on energy, travel, and waste metrics, charting real-time analytical feedback graphs.",
    tags: ["HTML5", "CSS3", "JAVASCRIPT", "PYTHON", "POWER BI", "GITHUB"],
    image: ecoosImg,
    links: {
      live: "https://priyanshuu-seven.vercel.app/",
      github: "https://github.com/thakur014/priyanshuu"
    },
    // Layout configurations for editorial rhythms
    layout: {
      align: "left", // Image on left, text on right
      aspect: "video", // Aspect ratios: video, square, portrait
      speedY: 0.1 // Parallax scroll factor
    }
  },
  {
    id: "02",
    title: "FOCUSFLOW",
    description: "A premium productivity workspace designed to streamline workflows. Combines customized focus session timers, project task boards, and daily stats tracking with offline persistence.",
    tags: ["HTML", "CSS"],
    image: focusflowImg,
    links: {
      live: "",
      github: ""
    },
    layout: {
      align: "right", // Image on right, text on left
      aspect: "video",
      speedY: -0.15
    }
  },
  {
    id: "03",
    title: "DSA PRACTICE",
    description: [
      "Solving DSA problems daily to improve logic, patterns, and coding consistency.",
      "→ Practicing Arrays, Linked Lists, Strings, Recursion, and basic problem-solving patterns.",
      "→ Building frontend projects while learning modern web technologies step by step.",
      "→ Exploring React, REST APIs, backend fundamentals, and AI-powered web features."
    ],
    tags: ["C++", "PYTHON", "DSA", "PROBLEM SOLVING"],
    image: dsaImg,
    links: {
      live: "",
      github: ""
    },
    layout: {
      align: "left",
      aspect: "video",
      speedY: 0.2
    }
  }
];


/**
 * Single source of truth for all portfolio content.
 * Update text, links, skills, or projects here and every section updates automatically.
 */

export const siteConfig = {
  name: "Parlapalli Charitha",
  firstName: "Charitha",
  monogram: "PC",
  role: "Full-Stack & AI Web Developer",
  tagline: "Building thoughtful, scalable web & AI-powered experiences.",
  location: "Bengaluru, Karnataka, India",
  availability: "Open to 2027 New Grad & Internship Opportunities",
  email: "1rn23is147charitha@gmail.com",
  phone: "+91 8309741002",
  phoneDisplay: "+91 83097 41002",
  phoneHref: "tel:+918309741002",
  linkedin: "https://www.linkedin.com/in/parlapalli-charitha-8a0b7b310",
  linkedinDisplay: "linkedin.com/in/parlapalli-charitha-8a0b7b310",
  // Optional: add your GitHub profile URL here to show the GitHub icon across the site
  github: "",
  resumePdf: "/Parlapalli_Charitha_Resume.pdf",
  about:
    "Final-year Information Science and Engineering student with a strong foundation in web development and programming. Skilled in HTML, CSS, JavaScript, React.js, Python, and SQL, with hands-on experience building responsive web applications and AI-integrated projects. Familiar with backend development, database management, and SDLC concepts. Passionate about developing user-friendly, scalable web applications while continuously improving full-stack development skills.",
  aboutShort:
    "Final-year Information Science & Engineering student at RNSIT, Bengaluru crafting responsive web applications and AI-integrated products with React, Python, Node.js, and SQL.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroStats = [
  { value: 9.08, decimals: 2, suffix: "", label: "CGPA at RNSIT" },
  { value: 2027, decimals: 0, suffix: "", label: "B.E. ISE Graduation", isYear: true },
  { value: 93, decimals: 0, suffix: "%", label: "Class XII (BIEAP)" },
  { value: 3, decimals: 0, suffix: "+", label: "Technical Certifications" },
];

export const highlights = [
  {
    title: "AI-Integrated Products",
    description:
      "Built automated document analysis, rule-based scoring, and personalized AI feedback workflows in PRISM.",
    icon: "sparkles",
  },
  {
    title: "Responsive by Default",
    description:
      "Mobile-first interfaces using React, Bootstrap, CSS Flexbox, and modern responsive design principles.",
    icon: "layout",
  },
  {
    title: "End-to-End Mindset",
    description:
      "Comfortable across UI, REST backends with Node & Express, relational databases, and SDLC practices.",
    icon: "layers",
  },
  {
    title: "Role-Based Systems",
    description:
      "Designed multi-role dashboards and approval flows for Faculty, HOD, Dean, and Principal stakeholders.",
    icon: "shield",
  },
] as const;

export type SkillIcon =
  | "python"
  | "javascript"
  | "sql"
  | "html"
  | "css"
  | "bootstrap"
  | "react"
  | "node"
  | "express"
  | "mysql"
  | "sqlite"
  | "git";

export interface SkillItem {
  name: string;
  icon: SkillIcon;
  level?: string;
}

export const skillCategories: {
  title: string;
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}[] = [
  {
    title: "Programming Languages",
    subtitle: "Core logic, scripting & data querying",
    accent: "from-violet-500/20 to-indigo-500/5",
    skills: [
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    title: "Frontend Development",
    subtitle: "Responsive, accessible user interfaces",
    accent: "from-cyan-500/20 to-sky-500/5",
    skills: [
      { name: "HTML5", icon: "html" },
      { name: "CSS3 & Flexbox", icon: "css" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "React.js", icon: "react", level: "Working" },
    ],
  },
  {
    title: "Backend & APIs",
    subtitle: "Server-side logic & REST workflows",
    accent: "from-emerald-500/20 to-teal-500/5",
    skills: [
      { name: "Node.js", icon: "node", level: "Working" },
      { name: "Express.js", icon: "express" },
    ],
  },
  {
    title: "Databases",
    subtitle: "Structured data modeling & management",
    accent: "from-amber-500/20 to-orange-500/5",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
];

export const marqueeSkills = [
  "React.js",
  "JavaScript",
  "Python",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MySQL",
  "SQLite",
  "CSS Flexbox",
  "Responsive Design",
  "Role-Based Access",
  "SDLC",
  "AI Integration",
];

export const coreConcepts = [
  "Responsive Web Design",
  "RESTful Workflows",
  "Database Management",
  "Role-Based Access Control",
  "SDLC Fundamentals",
  "Rule-Based Scoring",
  "Document Analysis",
  "UI/UX Thinking",
];

export interface Project {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  featured: boolean;
  image: string;
  accent: "violet" | "emerald";
  tech: string[];
  highlights: string[];
  overview: string;
  architecture: { title: string; detail: string }[];
  impact: string[];
  // Optional: paste real repository / live demo URLs when ready
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "prism",
    name: "PRISM — Performance Review Intelligence System",
    shortName: "PRISM",
    tagline: "AI-powered faculty appraisal & evaluation platform for UGC-PBAS automation.",
    category: "Full-Stack · AI Integration",
    featured: true,
    image: "/images/prism-preview.png",
    accent: "violet",
    tech: ["React.js", "Node.js", "Express.js", "SQLite", "AI Feedback"],
    highlights: [
      "Developed an AI-powered system to automate UGC-PBAS faculty appraisal and evaluation.",
      "Implemented automated document analysis, rule-based scoring, and AI-generated personalized feedback.",
      "Designed role-based dashboards and approval workflows for Faculty, HOD, Dean, and Principal.",
    ],
    overview:
      "PRISM (Performance Review Intelligence System for Managing Faculty Appraisals) modernizes the manual UGC-PBAS appraisal cycle. Faculty submit supporting documents, the system analyzes evidence and applies rule-based scoring, generates personalized AI feedback, and routes appraisals through a structured multi-tier approval workflow.",
    architecture: [
      {
        title: "React Role-Based Dashboards",
        detail:
          "Dedicated views and actions tailored for Faculty, HOD, Dean, and Principal with clear appraisal status tracking.",
      },
      {
        title: "Node.js + Express API Layer",
        detail:
          "Handles appraisal submissions, document processing pipelines, rule evaluation, and hierarchical approvals.",
      },
      {
        title: "Document Analysis + Rule Engine",
        detail:
          "Extracts evidence from submitted documents and maps achievements to UGC-PBAS scoring criteria consistently.",
      },
      {
        title: "Personalized AI Feedback",
        detail:
          "Summarizes strengths, highlights gaps, and suggests actionable improvements for each faculty member.",
      },
      {
        title: "SQLite Persistence",
        detail:
          "Lightweight relational storage for users, roles, appraisal cycles, scores, feedback, and approval history.",
      },
    ],
    impact: [
      "4 stakeholder roles unified in one workflow",
      "Automated UGC-PBAS rule-based scoring",
      "Reduced manual document review effort",
      "Actionable, personalized AI recommendations",
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "sunrise-avenue",
    name: "Sunrise Avenue — Flat Booking Website",
    shortName: "Sunrise Avenue",
    tagline: "Responsive residential property discovery & flat booking experience.",
    category: "Frontend · Responsive Web",
    featured: true,
    image: "/images/sunrise-preview.png",
    accent: "emerald",
    tech: ["HTML5", "CSS3", "JavaScript", "CSS Flexbox", "Bootstrap"],
    highlights: [
      "Developed a responsive flat booking website allowing users to browse and explore 2BHK, 3BHK, and 4BHK residential properties.",
      "Implemented JavaScript-based dynamic navigation and section management to improve user interaction.",
      "Designed responsive layouts using Bootstrap, CSS Flexbox, and responsive web design principles.",
    ],
    overview:
      "Sunrise Avenue is a modern residential real-estate website that helps prospective buyers explore 2BHK, 3BHK, and 4BHK configurations. It focuses on clean property presentation, smooth client-side navigation between sections, and layouts that adapt gracefully from mobile phones to widescreen desktops.",
    architecture: [
      {
        title: "Property Exploration UI",
        detail:
          "Structured property sections for 2BHK, 3BHK, and 4BHK homes with clear specifications and booking calls-to-action.",
      },
      {
        title: "Dynamic JavaScript Navigation",
        detail:
          "Client-side section switching and interactive navigation keep browsing fast without unnecessary page reloads.",
      },
      {
        title: "Bootstrap Grid + CSS Flexbox",
        detail:
          "Combines Bootstrap's responsive grid with custom Flexbox alignment for consistent spacing across breakpoints.",
      },
      {
        title: "Mobile-First Responsiveness",
        detail:
          "Fluid typography, adaptive cards, and touch-friendly controls ensure a smooth experience on every screen size.",
      },
    ],
    impact: [
      "3 property configurations (2 / 3 / 4 BHK)",
      "Seamless dynamic section navigation",
      "Consistent layout across mobile, tablet & desktop",
      "Clear inquiry-to-booking user journey",
    ],
    githubUrl: "",
    liveUrl: "",
  },
];

export const education = [
  {
    institution: "RNS Institute of Technology",
    location: "Bengaluru, Karnataka",
    degree: "B.E. — Information Science and Engineering",
    period: "2023 — 2027",
    score: "9.08",
    scoreLabel: "CGPA",
    maxPercent: 90.8,
    current: true,
    description:
      "Pursuing Information Science & Engineering with focus on full-stack web development, databases, Python programming, and AI-integrated software systems.",
    tags: ["Web Development", "DBMS", "Python", "Software Engineering"],
  },
  {
    institution: "SR College for Girls",
    location: "Anantapur, Andhra Pradesh",
    degree: "Class XII — BIEAP (MPC)",
    period: "2023",
    score: "93%",
    scoreLabel: "Aggregate",
    maxPercent: 93,
    current: false,
    description:
      "Completed Intermediate education in Mathematics, Physics, and Chemistry under the Board of Intermediate Education, Andhra Pradesh.",
    tags: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Kadapa, Andhra Pradesh",
    degree: "Class X — CBSE",
    period: "2021",
    score: "89%",
    scoreLabel: "Aggregate",
    maxPercent: 89,
    current: false,
    description:
      "Completed secondary schooling under CBSE at Jawahar Navodaya Vidyalaya with a strong academic and analytical foundation.",
    tags: ["CBSE", "Science & Mathematics"],
  },
];

export const certifications = [
  {
    title: "Programming Foundations with Python",
    keySkills: ["Python", "Problem Solving"],
    icon: "python" as SkillIcon,
    description:
      "Completed a foundational course building a strong base in Python programming and structured problem solving.",
    takeaways: [
      "Variables, data types & operators",
      "Control statements & loops",
      "Functions & modular code",
      "Algorithmic problem solving",
    ],
    credentialUrl: "",
  },
  {
    title: "Building Responsive Websites",
    keySkills: ["HTML", "CSS", "Bootstrap"],
    icon: "bootstrap" as SkillIcon,
    description:
      "Completed a comprehensive course focused on responsive web design using Bootstrap and CSS Flexbox.",
    takeaways: [
      "Responsive grid-based layouts",
      "Bootstrap components & utilities",
      "CSS Flexbox alignment",
      "Cross-device design principles",
    ],
    credentialUrl: "",
  },
  {
    title: "Introduction to Databases",
    keySkills: ["MySQL", "SQL"],
    icon: "mysql" as SkillIcon,
    description:
      "Completed a foundational course on database fundamentals and techniques for managing structured data efficiently.",
    takeaways: [
      "Relational database concepts",
      "Storing & retrieving data with SQL",
      "Querying & filtering records",
      "Efficient structured data management",
    ],
    credentialUrl: "",
  },
];

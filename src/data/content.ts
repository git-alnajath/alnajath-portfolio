import experienceJson from "./experience.json";
import type { Experience } from "../lib/experience";

export const NAV = ["about", "experience", "projects", "skills", "contact"];

/** Bundled fallback — live updates are fetched from the repo's experience.json at runtime. */
export const EXPERIENCES = experienceJson as Experience[];

export const ROLES = [
  "Frontend Developer",
  "React.js Engineer",
  "Next.js Developer",
  "UI Architect",
  "E-Commerce Builder",
];

export const TECH = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Redux",
  "Axios",
  "REST APIs",
];

export const STATS = [
  { num: 7, suffix: "+", label: "core modules delivered", count: true },
  { num: 0.8, suffix: "m", label: "production experience", count: true, decimal: true },
  { num: "MCA", label: "master's degree" },
  { num: "∞", label: "things to learn" },
];

export type ProjectKind = "ecommerce" | "weather" | "dessert" | "bird";

export interface Project {
  num: string;
  name: string;
  category: string;
  kind: ProjectKind;
  desc: string;
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    num: "01",
    name: "E-Commerce Platform",
    category: "Web Application",
    kind: "ecommerce",
    desc: "Full-featured multi-module e-commerce app built from scratch as sole frontend developer. SSR & SSG optimized with complete API integration.",
    tags: ["Next.js", "React.js", "TypeScript", "Tailwind", "Redux"],
  },
  {
    num: "02",
    name: "Weather App",
    category: "API · Interface",
    kind: "weather",
    desc: "Responsive weather app with real-time city search, dynamic data fetching from OpenWeather API, and an interactive UI.",
    tags: ["React.js", "OpenWeather API", "Responsive"],
  },
  {
    num: "03",
    name: "Desserts — Mini E-Commerce",
    category: "Mini Store",
    kind: "dessert",
    desc: "Product listing, cart management, and billing system built with React hooks and functional components.",
    tags: ["React.js", "React Hooks", "Custom CSS"],
  },
  {
    num: "04",
    name: "Bird Sound Classification",
    category: "Machine Learning",
    kind: "bird",
    desc: "Academic ML model classifying bird species from audio recordings with feature extraction and accuracy testing.",
    tags: ["Python", "Machine Learning", "Audio ML"],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Framework",
    copy: "The core stack I build production interfaces with.",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "State & Data",
    copy: "Managing client state and wiring real APIs.",
    skills: ["Redux", "React Context", "Axios / REST", "SSR / SSG"],
  },
  {
    title: "Languages",
    copy: "The fundamentals underneath every component.",
    skills: ["JavaScript ES6+", "HTML5", "CSS3"],
  },
  {
    title: "Workflow",
    copy: "How I ship and collaborate day to day.",
    skills: ["Git / GitHub", "Agile / Scrum", "Responsive UI"],
  },
];

export type ContactId = "mail" | "linkedin" | "github";

export const CONTACT_LINKS: { id: ContactId; label: string; sub: string; href: string }[] = [
  { id: "mail", label: "alnajath1@gmail.com", sub: "Email", href: "mailto:alnajath1@gmail.com" },
  { id: "linkedin", label: "linkedin.com/in/al-najath-", sub: "LinkedIn", href: "https://www.linkedin.com/in/al-najath-/" },
  { id: "github", label: "github.com/git-alnajath", sub: "GitHub", href: "https://github.com/git-alnajath" },
];

export const GITHUB_URL = "https://github.com/git-alnajath";

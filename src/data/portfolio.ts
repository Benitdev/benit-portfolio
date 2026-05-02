import {
  Blocks,
  Box,
  BrainCircuit,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Layers3,
  Network,
  Orbit,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

export const stats = [
  { value: "3+", label: "Years building production software" },
  { value: "30%", label: "Performance improvement delivered" },
  { value: "16", label: "Engineers collaborated with in Agile teams" },
];

export const techStack = [
  { name: "Next.js", icon: Blocks, color: "cyan" },
  { name: "React", icon: Orbit, color: "blue" },
  { name: "TypeScript", icon: Code2, color: "violet" },
  { name: "Golang", icon: Server, color: "emerald" },
  { name: "Node.js", icon: Box, color: "magenta" },
  { name: "Tailwind", icon: Palette, color: "cyan" },
  { name: "Laravel / PHP", icon: Code2, color: "violet" },
  { name: "MySQL / MongoDB", icon: Database, color: "blue" },
  { name: "Docker", icon: Container, color: "violet" },
  { name: "Storybook", icon: Cloud, color: "magenta" },
];

export const projects = [
  {
    title: "Deloitte Accounting Platform",
    description:
      "Enterprise accounting web application built with React and Golang, focused on reliable workflows, reusable UI foundations, and measurable performance gains.",
    tags: ["React", "Golang", "UI System", "Performance"],
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "Vegekul Commerce System",
    description:
      "Commercial vegetable ordering platform for restaurants, developed with React and PHP in a 16-member Agile team.",
    tags: ["React", "PHP", "Agile", "Commerce"],
    accent: "from-fuchsia-400 to-violet-500",
  },
  {
    title: "Reusable Component Architecture",
    description:
      "Component system that improved UI consistency, development speed, and maintainability across production features.",
    tags: ["React", "Storybook", "Tailwind", "DX"],
    accent: "from-blue-400 to-cyan-300",
  },
  {
    title: "Performance Refactor Initiative",
    description:
      "Targeted frontend and application refactors that reduced latency and improved application performance by 30%.",
    tags: ["Optimization", "React", "Refactor", "Latency"],
    accent: "from-violet-400 to-cyan-400",
  },
];

export const systems = [
  { name: "Frontend engineering", value: 94, icon: Layers3 },
  { name: "Backend development", value: 86, icon: Server },
  { name: "UI systems", value: 90, icon: Sparkles },
  { name: "Performance tuning", value: 88, icon: Gauge },
  { name: "Database design", value: 82, icon: Database },
  { name: "Team collaboration", value: 91, icon: Network },
];

export const timeline = [
  {
    period: "Mar 2023 - Present",
    role: "Software Engineer - KOZOCOM",
    summary:
      "Designing, developing, and maintaining scalable software for production environments. Built enterprise accounting and commerce systems with React, Golang, PHP, reusable UI architecture, and performance-focused refactors.",
  },
  {
    period: "Sep 2022 - Jan 2023",
    role: "Frontend Intern - Safehorizons Software Service",
    summary:
      "Developed responsive UI features with HTML, CSS, JavaScript, and React while fixing bugs, improving UI performance, and learning production frontend practices.",
  },
  {
    period: "Sep 2019 - Jun 2023",
    role: "Information Technology - Da Nang University of Technology and Education",
    summary:
      "Completed an Information Technology major with a strong foundation in software engineering, problem solving, databases, and web application development.",
  },
];

export const socials = [
  { label: "GitHub", icon: GitBranch, href: "https://github.com/benitdev" },
  { label: "Location", icon: ShieldCheck, href: "https://www.google.com/maps/place/Da+Nang" },
  { label: "Email", icon: Terminal, href: "mailto:benitdev@gmail.com" },
];

export const terminalLines = [
  "boot thien.profile --role=software-engineer",
  "compile stack: react nextjs typescript golang php",
  "optimize latency --target=production --gain=30%",
  "status: available_for_high-impact_builds",
];

export const profileSignals = [
  { label: "Name", value: "Phan Van Thien" },
  { label: "Location", value: "Da Nang, Viet Nam" },
  { label: "Core stack", value: "React / Next / TS" },
  { label: "Backend stack", value: "Golang / PHP / Node" },
];

export const principles = [
  { icon: Cpu, title: "Performance first", text: "I care about speed, latency, and clean execution paths because users feel every millisecond." },
  { icon: BrainCircuit, title: "Product-minded delivery", text: "I turn requirements into practical features that are maintainable, useful, and ready for real teams." },
  { icon: Workflow, title: "Reliable collaboration", text: "I work clearly with stakeholders and engineers across Agile teams to ship stable production software." },
];

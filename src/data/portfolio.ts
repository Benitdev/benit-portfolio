import {
  BrainCircuit,
  Cpu,
  GitBranch,
  Layers3,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";

export const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Toolkit", href: "#stack" },
  { label: "Approach", href: "#approach" },
  { label: "Writing", href: "#blog-preview" },
];

export const stats = [
  { value: "3+", label: "Years shipping production software" },
  { value: "~30%", label: "UI responsiveness gain on enterprise platform" },
  { value: "16", label: "Engineers on largest Agile delivery squad" },
];

export const profileSignals = [
  { label: "Name", value: "Phan Van Thien" },
  { label: "Based in", value: "Da Nang, Vietnam" },
  { label: "Frontend", value: "React, Next.js, TypeScript" },
  { label: "Graphics", value: "Three.js, React Three Fiber, GLSL" },
];

export const toolkitGroups = [
  {
    icon: Layers3,
    title: "Frontend & WebGL",
    summary: "Accessible product UI, real-time browser graphics, and the tooling to keep both maintainable.",
    tools: ["React", "Next.js", "TypeScript", "Three.js / R3F", "GLSL shaders", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Architecture & backend",
    summary: "Typed services, clear data boundaries, and APIs that stay predictable as features grow.",
    tools: ["Golang", "Laravel / PHP", "Node.js", "REST & typed contracts", "MySQL", "MongoDB"],
  },
  {
    icon: Sparkles,
    title: "Craft & delivery",
    summary: "Shared UI standards, performance budgets, and release practices that reduce rework across teams.",
    tools: ["Design systems", "Storybook", "Core Web Vitals", "Profiling", "Docker", "Agile delivery"],
  },
];

export const projects = [
  {
    title: "Enterprise Accounting Platform",
    client: "Deloitte, via KOZOCOM",
    year: "2023 - Present",
    role: "Frontend ownership · performance · shared UI",
    description:
      "Audit and finance teams use this platform daily for high-volume data work. I own complex React interfaces on Golang services, introduced a shared component foundation, and led refactors that made core workflows noticeably faster.",
    challenge: "Dense financial workflows had slow interactions and inconsistent UI patterns across feature teams.",
    contribution: "Profiled render paths, refactored high-cost screens, and introduced reusable interface primitives.",
    impact: "~30% faster UI response times",
    signal: "Response time",
    metric: "-30%",
    visual: "performance" as const,
    stack: ["React", "Golang", "Design System", "Performance"],
  },
  {
    title: "Vegekul B2B Commerce System",
    client: "KOZOCOM",
    year: "2023",
    role: "Product frontend · admin workflows",
    description:
      "An ordering platform linking fresh-produce suppliers with restaurants. I built customer ordering flows and internal admin tools in React and PHP on a 16-engineer Agile squad, shipping iteratively without breaking production.",
    challenge: "Suppliers and restaurants needed dependable ordering flows across distinct operational roles.",
    contribution: "Built customer journeys and admin tooling while coordinating delivery across a 16-person squad.",
    impact: "Live commerce flows on a 16-person squad",
    signal: "Delivery squad",
    metric: "16",
    visual: "commerce" as const,
    stack: ["React", "PHP", "Agile", "Commerce"],
  },
  {
    title: "Reusable Component Architecture",
    client: "Internal platform",
    year: "2023 - 2024",
    role: "Design-system architecture · developer experience",
    description:
      "A Storybook-backed design system that replaced one-off UI implementations across feature teams. Documented patterns, accessibility defaults, and migration paths so new screens shipped faster with fewer regressions.",
    challenge: "Repeated one-off components created visual drift, slower reviews, and avoidable regressions.",
    contribution: "Designed shared primitives, documented usage, and created migration paths teams could adopt gradually.",
    impact: "Adopted across multiple feature teams",
    signal: "Shared primitives",
    metric: "24+",
    visual: "system" as const,
    stack: ["React", "Storybook", "Tailwind", "DX"],
  },
  {
    title: "Frontend Performance Initiative",
    client: "Enterprise platform",
    year: "2024",
    role: "Profiling · rendering · delivery",
    description:
      "A dedicated pass over the slowest user journeys: profiling render paths, tightening data fetching, and reducing bundle weight. Changes targeted the workflows product and QA flagged as painful, not vanity metrics.",
    challenge: "Core workflows felt slow under production-scale data despite acceptable synthetic scores.",
    contribution: "Connected profiler evidence with user-reported friction, then shipped targeted rendering and data fixes.",
    impact: "Lower latency on core workflows",
    signal: "Render budget",
    metric: "<16ms",
    visual: "latency" as const,
    stack: ["Optimization", "React", "Profiling", "Latency"],
  },
];

export const principles = [
  {
    icon: Cpu,
    title: "Speed is part of the product",
    text: "Users decide whether software feels trustworthy in the first second of interaction. I set performance budgets early, profile before guessing, and treat regressions with the same urgency as functional bugs.",
  },
  {
    icon: BrainCircuit,
    title: "Build for the next engineer",
    text: "Readable structure, typed boundaries, and sensible abstractions matter because someone else will extend the code six months from now. I optimize for clarity that survives handoff, not demos that impress for a week.",
  },
  {
    icon: Workflow,
    title: "Ship in verified increments",
    text: "I break work into reviewable slices, align scope with product early, and keep production stable while iterating. Predictable delivery beats big-bang releases that stall in QA.",
  },
];

export const timeline = [
  {
    period: "Mar 2023 - Present",
    role: "Software Engineer · KOZOCOM",
    summary:
      "Build and maintain enterprise software for audit, finance, and commerce clients. Shipped a Deloitte accounting platform and a B2B ordering system with React, Golang, and PHP, plus a shared UI architecture and performance work that improved responsiveness by roughly 30%.",
  },
  {
    period: "Sep 2022 - Jan 2023",
    role: "Frontend Intern · Safehorizons Software Service",
    summary:
      "Delivered responsive UI in HTML, CSS, JavaScript, and React. Fixed production defects, tightened page performance, and learned to write frontend code that survives real users and real deadlines.",
  },
  {
    period: "Sep 2019 - Jun 2023",
    role: "B.Eng, Information Technology · Da Nang University of Technology and Education",
    summary:
      "Studied software engineering, algorithms, databases, and web development. The fundamentals still shape how I think about data flow, system boundaries, and trade-offs in production code.",
  },
];

export const socials = [
  { label: "GitHub", value: "@benitdev", icon: GitBranch, href: "https://github.com/benitdev" },
  { label: "Email", value: "benitdev@gmail.com", icon: Mail, href: "mailto:benitdev@gmail.com" },
  { label: "Location", value: "Da Nang, Vietnam", icon: MapPin, href: "https://www.google.com/maps/place/Da+Nang" },
];

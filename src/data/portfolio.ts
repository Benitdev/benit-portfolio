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
  { value: "7+", label: "Years experience" },
  { value: "42", label: "Projects shipped" },
  { value: "18", label: "Technologies mastered" },
];

export const techStack = [
  { name: "Next.js", icon: Blocks, color: "cyan" },
  { name: "React", icon: Orbit, color: "blue" },
  { name: "TypeScript", icon: Code2, color: "violet" },
  { name: "Node.js", icon: Server, color: "emerald" },
  { name: "Three.js", icon: Box, color: "magenta" },
  { name: "Tailwind", icon: Palette, color: "cyan" },
  { name: "PostgreSQL", icon: Database, color: "blue" },
  { name: "Docker", icon: Container, color: "violet" },
  { name: "AWS", icon: Cloud, color: "magenta" },
];

export const projects = [
  {
    title: "Neural Ops Console",
    description:
      "A real-time observability cockpit for distributed systems with event replay, anomaly scoring, and command-grade dashboards.",
    tags: ["Next.js", "WebSockets", "Postgres", "AWS"],
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "Hologrid Commerce",
    description:
      "A high-conversion storefront architecture with edge-rendered catalogs, payment orchestration, and sub-second interactions.",
    tags: ["React", "Edge", "Stripe", "Tailwind"],
    accent: "from-fuchsia-400 to-violet-500",
  },
  {
    title: "Kinetic Studio",
    description:
      "A browser-native motion design tool using WebGL previews, timeline editing, and export pipelines for product teams.",
    tags: ["Three.js", "R3F", "Motion", "Canvas"],
    accent: "from-blue-400 to-cyan-300",
  },
  {
    title: "Signal Mesh API",
    description:
      "A fault-tolerant backend platform with typed contracts, queues, telemetry, and horizontal scaling built in.",
    tags: ["Node.js", "Docker", "Queues", "OpenAPI"],
    accent: "from-violet-400 to-cyan-400",
  },
];

export const systems = [
  { name: "Backend systems", value: 94, icon: Server },
  { name: "Frontend engineering", value: 96, icon: Layers3 },
  { name: "Cloud infrastructure", value: 88, icon: Cloud },
  { name: "Motion interfaces", value: 84, icon: Sparkles },
  { name: "Performance tuning", value: 91, icon: Gauge },
  { name: "Architecture", value: 93, icon: Network },
];

export const timeline = [
  {
    period: "2024 - Now",
    role: "Senior Software Engineer",
    summary:
      "Leading performant product systems, 3D web experiences, and resilient service architecture for high-growth teams.",
  },
  {
    period: "2021 - 2024",
    role: "Full-Stack Engineer",
    summary:
      "Shipped customer-facing platforms, internal tools, and API ecosystems with a focus on reliability and velocity.",
  },
  {
    period: "2019 - 2021",
    role: "Frontend Engineer",
    summary:
      "Built polished interfaces, design systems, and animation-rich experiences across React and TypeScript stacks.",
  },
];

export const socials = [
  { label: "GitHub", icon: GitBranch, href: "https://github.com/" },
  { label: "LinkedIn", icon: ShieldCheck, href: "https://www.linkedin.com/" },
  { label: "Email", icon: Terminal, href: "mailto:hello@example.com" },
];

export const terminalLines = [
  "boot portfolio.kernel --mode=high-performance",
  "compile systems: webgl ui api cloud",
  "deploy impossible_ideas --target=production",
  "status: ready_for_next_mission",
];

export const profileSignals = [
  { label: "Latency budget", value: "43ms" },
  { label: "Uptime target", value: "99.99%" },
  { label: "Build mode", value: "Precision" },
  { label: "Core stack", value: "TS / React / Node" },
];

export const principles = [
  { icon: Cpu, title: "Systems thinking", text: "I design interfaces and services as one coherent execution path." },
  { icon: BrainCircuit, title: "Product intuition", text: "Technical decisions stay connected to speed, clarity, and revenue." },
  { icon: Workflow, title: "Operational rigor", text: "Observability, testing, and maintainability are part of the first pass." },
];

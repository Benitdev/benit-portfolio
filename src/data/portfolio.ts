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

// Structural, locale-independent data only. All user-facing prose lives in the
// translation dictionaries (src/i18n/dictionaries/*). Arrays here are kept in
// the SAME ORDER as their dictionary counterparts and zipped by index.

export const navLinks = [
  { href: "#projects" },
  { href: "#about" },
  { href: "#stack" },
  { href: "#approach" },
  { href: "#experience" },
  { href: "#blog-preview" },
];

export const stats = [{ value: "3+" }, { value: "~30%" }, { value: "16" }];

export const profileSignals = [
  { value: "Phan Van Thien" },
  { value: "Da Nang, Vietnam" },
  { value: "React, Next.js, TypeScript" },
  { value: "Golang, Node.js, PHP" },
];

export const toolkitGroups = [
  {
    icon: Layers3,
    tools: ["React", "Next.js", "TypeScript", "Three.js / R3F", "GLSL shaders", "Tailwind CSS"],
  },
  {
    icon: Server,
    tools: ["Golang", "Laravel / PHP", "Node.js", "REST & typed contracts", "MySQL", "MongoDB"],
  },
  {
    icon: Sparkles,
    tools: ["Design systems", "Storybook", "Core Web Vitals", "Profiling", "Docker", "Agile delivery"],
  },
];

export const projects = [
  {
    metric: "-30%",
    visual: "performance" as const,
    stack: ["React", "Golang", "Design System", "Performance"],
  },
  {
    metric: "16",
    visual: "commerce" as const,
    stack: ["React", "PHP", "Agile", "Commerce"],
  },
  {
    metric: "24+",
    visual: "system" as const,
    stack: ["React", "Storybook", "Tailwind", "DX"],
  },
  {
    metric: "<16ms",
    visual: "latency" as const,
    stack: ["Optimization", "React", "Profiling", "Latency"],
  },
];

export const principles = [{ icon: Cpu }, { icon: BrainCircuit }, { icon: Workflow }];

export const socials = [
  { value: "@benitdev", icon: GitBranch, href: "https://github.com/benitdev" },
  { value: "benitdev@gmail.com", icon: Mail, href: "mailto:benitdev@gmail.com" },
  { value: "Da Nang, Vietnam", icon: MapPin, href: "https://www.google.com/maps/place/Da+Nang" },
];

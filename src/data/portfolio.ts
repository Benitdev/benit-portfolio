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
  { value: "Golang, Rust, Node.js, PHP" },
];

export const toolkitGroups = [
  {
    icon: Layers3,
    tools: ["React", "Next.js", "TypeScript", "Three.js / R3F", "GLSL shaders", "Tailwind CSS"],
  },
  {
    icon: Server,
    tools: ["Rust / GPUI", "Golang", "Node.js", "Laravel / PHP", "REST & typed contracts", "SQLite & MySQL"],
  },
  {
    icon: Sparkles,
    tools: ["Design systems", "Storybook", "Core Web Vitals", "Profiling", "Docker", "Agile delivery"],
  },
];

export type ProjectVisualVariant = "desktop" | "performance" | "commerce" | "system" | "latency";

export type ProjectLinks = {
  website?: string;
  github?: string;
};

export type ProjectMeta = {
  id: string;
  metric: string;
  visual: ProjectVisualVariant;
  imageSrc?: string;
  stack: string[];
  links?: ProjectLinks;
};

export const projects: ProjectMeta[] = [
  {
    id: "bencode",
    metric: "100% GPU",
    visual: "desktop",
    imageSrc: "/projects/bencode-workspace.webp",
    stack: ["Rust", "GPUI / Metal", "macOS", "Tokio", "SQLite", "Alacritty PTY"],
    links: {
      website: "https://benitdev.github.io/bencode/",
      github: "https://github.com/Benitdev/bencode",
    },
  },
  {
    id: "enterprise-accounting",
    metric: "-30%",
    visual: "performance",
    imageSrc: "/projects/enterprise-accounting-system.webp",
    stack: ["React", "Golang", "Design System", "Performance"],
  },
  {
    id: "vegekul-commerce",
    metric: "16",
    visual: "commerce",
    stack: ["React", "PHP", "Agile", "Commerce"],
  },
  {
    id: "component-architecture",
    metric: "24+",
    visual: "system",
    stack: ["React", "Storybook", "Tailwind", "DX"],
  },
  {
    id: "frontend-performance",
    metric: "<16ms",
    visual: "latency",
    stack: ["Optimization", "React", "Profiling", "Latency"],
  },
];

export const principles = [{ icon: Cpu }, { icon: BrainCircuit }, { icon: Workflow }];

export const socials = [
  { value: "@benitdev", icon: GitBranch, href: "https://github.com/benitdev" },
  { value: "benitdev@gmail.com", icon: Mail, href: "mailto:benitdev@gmail.com" },
  { value: "Da Nang, Vietnam", icon: MapPin, href: "https://www.google.com/maps/place/Da+Nang" },
];

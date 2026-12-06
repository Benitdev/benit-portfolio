// English is the canonical dictionary: its shape defines `Dictionary` (see
// ../types.ts). Keep keys in sync across every locale.
export const en = {
  languageSwitcher: {
    label: "Language",
  },
  nav: {
    links: ["Work", "About", "Toolkit", "Approach", "Experience", "Writing"],
    contact: "Contact",
    role: "Software engineer",
    menuIndex: "Navigation index",
    toggleMenu: "Toggle menu",
    home: "Phan Van Thien — home",
  },
  hero: {
    availability: "Available for selected roles",
    location: "Da Nang, Vietnam",
    kicker: "Software engineer / 2026",
    focusEyebrow: "Engineering focus",
    statement: "Fast interfaces for products that cannot afford to feel slow.",
    systemsEyebrow: "Production systems",
    subhead:
      "I turn complex requirements into clear, measurable, production-ready digital systems.",
    techTags: ["React / Next.js", "WebGL", "Typed services"],
    primaryCta: "View selected work",
    secondaryCta: "Contact",
    selectedWork: "Selected work",
    selectedWorkNote: "Production systems and measurable outcomes",
    specialties: ["Interface architecture", "WebGL systems", "Performance engineering"],
    artifactLabel: "System artifact 01",
    artifactNote: "Pointer reactive / 60 fps",
    identityRole: "Frontend & Full-stack Engineer",
    identityStack: "React · Next.js · WebGL · 3+ yrs, enterprise",
  },
  proof: {
    badge: "Proof in production",
    title: "Outcomes that survived real users.",
    subhead:
      "Measured performance, shared foundations, and delivery experience from software used in daily operations.",
    stats: [
      {
        label: "Years shipping production software",
        eyebrow: "Production tenure",
        note: "Enterprise finance and B2B commerce",
      },
      {
        label: "UI responsiveness gain on enterprise platform",
        eyebrow: "Measured improvement",
        note: "Core workflow responsiveness",
      },
      {
        label: "Engineers on largest Agile delivery squad",
        eyebrow: "Delivery scale",
        note: "Cross-functional Agile collaboration",
      },
    ],
    deltaBaseline: "Baseline",
    deltaOptimized: "Optimized",
    timelineNow: "NOW",
    squadTopology: "Squad topology",
    squadDisciplines: "4 disciplines",
    capabilityEyebrow: "Capability map",
    capabilityNote: "The tools are useful. How they connect is the real skill.",
    capabilityGroups: ["Interface systems", "Services & data", "Delivery craft"],
  },
  about: {
    title: "Production engineering with a performance edge",
    subhead:
      "I design and ship web applications, shared UI foundations, and full-stack features where responsiveness, maintainability, and measurable outcomes matter.",
    roleLine: "Frontend & Full-stack Software Engineer",
    bio: "Three years in production software, from a Deloitte accounting platform to B2B commerce at KOZOCOM, alongside building BenCode—a GPU-drawn native macOS workspace in Rust and GPUI. Most of my work sits at the intersection of interface architecture, render performance, and systems craft.",
    focusLabel: "Current focus",
    focusAreas: [
      "GPU-accelerated native desktop tooling in Rust and GPUI",
      "Real-time WebGL and GLSL-driven browser interfaces",
      "Design systems other teams adopt without friction",
      "Performance work tied to profiling data, not guesswork",
    ],
    signalLabels: ["Name", "Based in", "Frontend", "Backend"],
  },
  projects: {
    title: "Work shipped to real users",
    subhead:
      "A native GPU-rendered desktop app in Rust, enterprise finance, B2B commerce, shared UI architecture, and targeted performance programs—each scoped, built, and maintained in production.",
    featuredLabel: "Featured build",
    caseStudy: "Case study",
    constraint: "Constraint",
    contributionLabel: "My contribution",
    outcome: "Outcome",
    visitSite: "Website",
    viewSource: "GitHub",
    items: [
      {
        title: "BenCode",
        client: "Open-source desktop app · macOS",
        year: "2026",
        role: "Creator · Rust & GPUI · Systems & UI",
        description:
          "A native macOS control plane for coding-agent CLIs—running Claude Code, Codex, Antigravity, Grok Build, and OpenCode side by side with a native editor, git graph, persistent terminals, and per-turn review diffs in one GPU-drawn window. Built in Rust and GPUI with zero Electron.",
        challenge:
          "Running multiple AI coding agents across terminal tabs fragments context, review diffs, permissions, and git state—while Electron shells consume gigabytes of RAM.",
        contribution:
          "Architected a multi-crate Rust + GPUI workspace driving agent CLIs over stdio, a Metal-accelerated UI, Alacritty-backed persistent PTY host, and per-turn file review.",
        impact: "~22 MB native macOS binary running 5 coding agents side by side",
        signal: "Native rendering",
      },
      {
        title: "Enterprise Accounting Platform",
        client: "Deloitte, via KOZOCOM",
        year: "2023 - Present",
        role: "Frontend ownership · performance · shared UI",
        description:
          "Audit and finance teams use this platform daily for high-volume data work. I own complex React interfaces on Golang services, introduced a shared component foundation, and led refactors that made core workflows noticeably faster.",
        challenge:
          "Dense financial workflows had slow interactions and inconsistent UI patterns across feature teams.",
        contribution:
          "Profiled render paths, refactored high-cost screens, and introduced reusable interface primitives.",
        impact: "~30% faster UI response times",
        signal: "Response time",
      },
      {
        title: "Vegekul B2B Commerce System",
        client: "KOZOCOM",
        year: "2023",
        role: "Product frontend · admin workflows",
        description:
          "An ordering platform linking fresh-produce suppliers with restaurants. I built customer ordering flows and internal admin tools in React and PHP on a 16-engineer Agile squad, shipping iteratively without breaking production.",
        challenge:
          "Suppliers and restaurants needed dependable ordering flows across distinct operational roles.",
        contribution:
          "Built customer journeys and admin tooling while coordinating delivery across a 16-person squad.",
        impact: "Live commerce flows on a 16-person squad",
        signal: "Delivery squad",
      },
      {
        title: "Reusable Component Architecture",
        client: "Internal platform",
        year: "2023 - 2024",
        role: "Design-system architecture · developer experience",
        description:
          "A Storybook-backed design system that replaced one-off UI implementations across feature teams. Documented patterns, accessibility defaults, and migration paths so new screens shipped faster with fewer regressions.",
        challenge:
          "Repeated one-off components created visual drift, slower reviews, and avoidable regressions.",
        contribution:
          "Designed shared primitives, documented usage, and created migration paths teams could adopt gradually.",
        impact: "Adopted across multiple feature teams",
        signal: "Shared primitives",
      },
      {
        title: "Frontend Performance Initiative",
        client: "Enterprise platform",
        year: "2024",
        role: "Profiling · rendering · delivery",
        description:
          "A dedicated pass over the slowest user journeys: profiling render paths, tightening data fetching, and reducing bundle weight. Changes targeted the workflows product and QA flagged as painful, not vanity metrics.",
        challenge:
          "Core workflows felt slow under production-scale data despite acceptable synthetic scores.",
        contribution:
          "Connected profiler evidence with user-reported friction, then shipped targeted rendering and data fixes.",
        impact: "Lower latency on core workflows",
        signal: "Render budget",
      },
    ],
  },
  toolkit: {
    eyebrow: "Toolkit",
    title: "The production stack I work in daily",
    subhead:
      "Typed React and Next.js on the surface, dependable services and data underneath, plus the delivery habits that keep releases predictable.",
    groups: [
      {
        title: "Frontend & WebGL",
        summary:
          "Accessible product UI, real-time browser graphics, and the tooling to keep both maintainable.",
      },
      {
        title: "Architecture & backend",
        summary:
          "Typed services, clear data boundaries, and APIs that stay predictable as features grow.",
      },
      {
        title: "Craft & delivery",
        summary:
          "Shared UI standards, performance budgets, and release practices that reduce rework across teams.",
      },
    ],
  },
  approach: {
    title: "How I work",
    subhead:
      "Three principles I use when scoping, building, and reviewing software. They keep projects moving without sacrificing quality after launch.",
    principleLabel: "Principle",
    principles: [
      {
        title: "Speed is part of the product",
        text: "Users decide whether software feels trustworthy in the first second of interaction. I set performance budgets early, profile before guessing, and treat regressions with the same urgency as functional bugs.",
      },
      {
        title: "Build for the next engineer",
        text: "Readable structure, typed boundaries, and sensible abstractions matter because someone else will extend the code six months from now. I optimize for clarity that survives handoff, not demos that impress for a week.",
      },
      {
        title: "Ship in verified increments",
        text: "I break work into reviewable slices, align scope with product early, and keep production stable while iterating. Predictable delivery beats big-bang releases that stall in QA.",
      },
    ],
  },
  experience: {
    title: "Experience",
    subhead:
      "A direct path from frontend fundamentals to enterprise delivery at KOZOCOM, with steady ownership of features teams rely on every day.",
    items: [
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
    ],
  },
  testimonials: {
    eyebrow: "Endorsements",
    title: "What teammates say",
    subhead:
      "Short words from people I've shipped production software with.",
    items: [] as Array<{ quote: string; author: string; role: string }>,
  },
  contact: {
    title: "Start a conversation",
    subhead:
      "Open to frontend, WebGL, and full-stack roles, plus selective contract work. Share what you're building and I'll reply within two business days.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    namePlaceholder: "Alex Morgan",
    emailPlaceholder: "you@company.com",
    messagePlaceholder:
      "What are you building? Timeline, team size, and where you need help are useful context.",
    submitIdle: "Send message",
    submitSending: "Sending…",
    submitNotice: "Sending your message…",
    submitSuccess: "Message sent. I'll reply within two business days.",
    submitError: "Something went wrong. Please email me directly at benitdev@gmail.com.",
    valueTitle: "Where I help most",
    valueBody:
      "Greenfield React and Next.js apps, WebGL-heavy interfaces, design-system foundations, typed full-stack features, and performance fixes backed by real metrics.",
  },
  socialLabels: ["GitHub", "Email", "Location"],
  blogPreview: {
    title: "Writing on building software",
    subhead:
      "Notes on rendering, API design, frontend performance, and cloud operations from projects I've shipped, profiled, or debugged.",
    cta: "All writing",
  },
  footer: {
    headline: "Have a product worth shipping?",
    subhead:
      "I partner with teams on fast interfaces, dependable full-stack features, and immersive WebGL when the experience needs it.",
    cta: "Get in touch",
    role: "Software Engineer · Da Nang, Vietnam",
    credit: "Built with Next.js, React Three Fiber, and Tailwind.",
  },
};

"use client";

import { useReducedMotion } from "motion/react";

const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Three.js",
  "GLSL",
  "Golang",
  "Tailwind",
  "Storybook",
  "Node.js",
  "Docker",
];

export function TechMarquee() {
  const reduce = useReducedMotion();
  const items = [...tools, ...tools];

  return (
    <section aria-hidden className="relative overflow-hidden border-b border-white/[0.06] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

      <div className={reduce ? "flex flex-wrap justify-center gap-3 px-5" : "marquee-track flex w-max gap-3"}>
        {items.map((tool, index) => (
          <span
            key={`${tool}-${index}`}
            className="rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-1.5 font-mono text-[12px] text-zinc-400"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}

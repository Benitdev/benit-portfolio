"use client";

import { motion } from "motion/react";
import { techStack } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const colorMap = {
  cyan: "border-cyan-300/30 text-cyan-200 shadow-cyan-500/20",
  blue: "border-blue-300/30 text-blue-200 shadow-blue-500/20",
  violet: "border-violet-300/30 text-violet-200 shadow-violet-500/20",
  magenta: "border-fuchsia-300/30 text-fuchsia-200 shadow-fuchsia-500/20",
  emerald: "border-emerald-300/30 text-emerald-200 shadow-emerald-500/20",
};

export function TechStack() {
  return (
    <section id="stack" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Orbiting tools for fast, scalable delivery"
          copy="A carefully chosen stack for interactive frontends, typed APIs, reliable persistence, deployment automation, and 3D web experiences."
        />

        <div className="relative mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="pointer-events-none absolute inset-6 rounded-full border border-cyan-300/10" />
          <div className="pointer-events-none absolute inset-20 rounded-full border border-fuchsia-300/10" />
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: index * 0.045 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className={`relative rounded-lg border bg-white/[0.045] p-5 shadow-2xl backdrop-blur-xl ${colorMap[tech.color as keyof typeof colorMap]}`}
            >
              <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-current opacity-10 blur-xl" />
              <div className="flex items-center gap-4">
                <div className="grid size-12 place-items-center rounded-md border border-current/25 bg-current/10">
                  <tech.icon className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{tech.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">production ready</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

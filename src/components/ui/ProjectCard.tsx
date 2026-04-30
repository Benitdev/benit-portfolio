"use client";

import { GitBranch, RadioTower } from "lucide-react";
import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/GlassCard";

type ProjectCardProps = {
  project: {
    title: string;
    description: string;
    tags: string[];
    accent: string;
  };
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      className="h-full [transform-style:preserve-3d]"
    >
      <GlassCard className="group flex h-full flex-col p-5">
        <div className="relative mb-6 aspect-video overflow-hidden rounded-md border border-white/10 bg-black/45">
          <div className={`absolute inset-x-6 top-6 h-1 bg-gradient-to-r ${project.accent} blur-sm`} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:22px_22px]" />
          <div className={`absolute inset-10 rounded-full bg-gradient-to-r ${project.accent} opacity-25 blur-3xl transition duration-500 group-hover:opacity-45`} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative size-24 rounded-full border border-cyan-300/35 bg-cyan-300/5 shadow-[0_0_44px_rgba(34,211,238,0.16)]">
              <div className="absolute inset-4 rounded-full border border-fuchsia-300/35" />
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-cyan-200/30" />
              <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-fuchsia-200/30" />
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-sm border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-1 text-xs text-cyan-100">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a className="inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-cyan-200" href="https://github.com/">
            <GitBranch className="size-4" /> GitHub
          </a>
          <a className="inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-fuchsia-200" href="https://example.com/">
            <RadioTower className="size-4" /> Demo
          </a>
        </div>
      </GlassCard>
    </motion.div>
  );
}

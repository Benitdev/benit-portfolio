"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projectsCopy } from "@/data/copy";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: {
    title: string;
    client: string;
    year: string;
    description: string;
    impact: string;
    stack: string[];
  };
  index: number;
  featured?: boolean;
};

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={cn("h-full", featured && "lg:col-span-full")}
    >
      <div
        className={cn(
          "spotlight-card group relative flex h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-panel transition duration-500 hover:border-white/[0.14]",
          featured ? "flex-col gap-6 p-8 lg:flex-row lg:items-stretch lg:p-10" : "flex-col p-7",
        )}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
        }}
      >
        {featured ? (
          <div
            className="relative min-h-[180px] overflow-hidden rounded-xl border border-white/[0.06] bg-[radial-gradient(circle_at_30%_30%,rgba(227,168,87,0.18),transparent_60%),#121214] lg:min-h-0 lg:w-[42%]"
            aria-hidden
          >
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-28 rounded-full border border-accent/30 bg-accent/5 shadow-[0_0_80px_rgba(227,168,87,0.2)]" />
              <div className="absolute size-40 rounded-full border border-white/[0.06]" />
            </div>
          </div>
        ) : null}

        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between font-mono text-xs text-zinc-600">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{project.year}</span>
          </div>

          <h3
            className={cn(
              "mt-5 font-semibold text-zinc-50 transition group-hover:text-white",
              featured ? "text-2xl tracking-[-0.02em] lg:text-3xl" : "text-xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-1.5 text-[13px] font-medium text-accent/90">{project.client}</p>
          <p className={cn("mt-4 flex-1 text-zinc-400", featured ? "max-w-2xl text-[15px] leading-7" : "text-[14px] leading-7")}>
            {project.description}
          </p>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Impact</span>
            <span className="text-right text-[13px] font-medium text-zinc-200">{project.impact}</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {featured ? (
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition group-hover:gap-2.5">
              {projectsCopy.featuredLabel}
              <ArrowUpRight className="size-4" />
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

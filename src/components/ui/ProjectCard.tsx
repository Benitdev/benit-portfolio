"use client";

import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

type ProjectCardProps = {
  project: {
    title: string;
    client: string;
    year: string;
    role: string;
    description: string;
    challenge: string;
    contribution: string;
    impact: string;
    signal: string;
    metric: string;
    visual: "performance" | "commerce" | "system" | "latency";
    stack: string[];
  };
  index: number;
  featured?: boolean;
};

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const { dict } = useLanguage();
  const t = dict.projects;
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: easeOut }}
      className={cn(
        "group relative h-full overflow-hidden border border-white/[0.08] bg-ink-panel transition-colors duration-500 hover:border-white/[0.16]",
        featured ? "rounded-2xl p-5 sm:p-8 lg:p-10" : "rounded-xl p-5 sm:p-6",
      )}
    >
      <div
        className={cn(
          "grid h-full",
          featured ? "gap-8 lg:grid-cols-[1.03fr_0.97fr] lg:items-center" : "gap-6",
        )}
      >
        <ProjectVisual
          variant={project.visual}
          metric={project.metric}
          signal={project.signal}
          compact={!featured}
        />

        <div className="flex h-full min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-600">
            <span>{String(index + 1).padStart(2, "0")} / {t.caseStudy}</span>
            <span>{project.year}</span>
          </div>

          <h3
            className={cn(
              "mt-5 font-semibold tracking-[-0.025em] text-zinc-50",
              featured ? "text-3xl sm:text-4xl" : "text-xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-accent/90">{project.client}</p>
          <p className="mt-2 text-sm text-zinc-500">{project.role}</p>

          <p
            className={cn(
              "text-zinc-300",
              featured ? "mt-6 text-[15px] leading-7" : "mt-5 flex-1 text-sm leading-7",
            )}
          >
            {project.description}
          </p>

          {featured ? (
            <dl className="mt-7 grid gap-5 border-y border-white/[0.07] py-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{t.constraint}</dt>
                <dd className="mt-2 text-sm leading-6 text-zinc-400">{project.challenge}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{t.contributionLabel}</dt>
                <dd className="mt-2 text-sm leading-6 text-zinc-400">{project.contribution}</dd>
              </div>
            </dl>
          ) : null}

          <div
            className={cn(
              "mt-6 flex items-start gap-3 rounded-lg border border-emerald-400/10 bg-emerald-400/[0.035] p-3.5",
              !featured && "min-h-[92px]",
            )}
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300/80" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/60">{t.outcome}</p>
              <p className="mt-1 text-sm font-medium text-zinc-200">{project.impact}</p>
            </div>
          </div>

          <ul
            className={cn(
              "mt-5 flex flex-wrap content-start gap-x-4 gap-y-2 text-xs text-zinc-500",
              !featured && "min-h-10",
            )}
          >
            {project.stack.map((tag) => (
              <li key={tag} className="before:mr-2 before:text-accent/60 before:content-['/']">
                {tag}
              </li>
            ))}
          </ul>

          {featured ? (
            <div className="mt-7 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent/75">
              <span className="h-px w-8 bg-accent/50" />
              {t.featuredLabel}
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

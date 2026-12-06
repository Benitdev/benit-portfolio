"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Database,
  Gauge,
  GitBranch,
  ShoppingCart,
  Terminal,
} from "lucide-react";
import type { ProjectLinks, ProjectVisualVariant } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scaleInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

type ProjectCardProps = {
  project: {
    id: string;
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
    visual: ProjectVisualVariant;
    imageSrc?: string;
    stack: string[];
    links?: ProjectLinks;
  };
  index: number;
  featured?: boolean;
};

const visualIcons: Record<ProjectVisualVariant, typeof Gauge> = {
  desktop: Terminal,
  performance: Gauge,
  commerce: ShoppingCart,
  system: Boxes,
  latency: Database,
};

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const { dict } = useLanguage();
  const t = dict.projects;
  const reduce = useReducedMotion();
  const SignalIcon = visualIcons[project.visual];

  if (!featured) {
    return (
      <motion.article
        {...scaleInView(reduce, { index, duration: 0.62 })}
        className="group grid gap-6 border-b border-white/[0.08] py-7 last:border-b-0 lg:grid-cols-[0.55fr_1.15fr_0.7fr] lg:items-start lg:gap-10"
      >
        <div>
          <div className="flex items-center justify-between gap-4 lg:block">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent/70">
              {String(index + 1).padStart(2, "0")} / {t.caseStudy}
            </span>
            <span className="font-mono text-xs text-zinc-400 lg:mt-3 lg:block">{project.year}</span>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center border border-accent/20 bg-accent/[0.05] text-accent">
              <SignalIcon className="size-4" strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400">{project.signal}</p>
              <p className="mt-0.5 text-xl font-semibold text-zinc-100">{project.metric}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 transition-colors group-hover:text-accent-soft">
            {project.title}
          </h3>
          <p className="mt-2 text-[15px] font-medium text-accent/90">{project.client}</p>
          <p className="mt-1 text-sm text-zinc-400">{project.role}</p>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-7 text-zinc-300">{project.description}</p>
        </div>

        <div className="lg:border-l lg:border-white/[0.08] lg:pl-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent/70">{t.outcome}</p>
          <p className="mt-3 text-base font-medium leading-6 text-zinc-200">{project.impact}</p>
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-xs leading-5 text-zinc-400">
            {project.stack.map((tag) => (
              <li key={tag} className="before:mr-1.5 before:text-accent/55 before:content-['/']">
                {tag}
              </li>
            ))}
          </ul>
          {project.links ? (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.links.website ? (
                <a
                  href={project.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-soft transition hover:text-accent"
                >
                  {t.visitSite}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition hover:text-white"
                >
                  <GitBranch className="size-3.5" />
                  {t.viewSource}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      {...scaleInView(reduce, { index, duration: 0.7 })}
      className="group relative h-full overflow-hidden rounded-[8px] border border-white/[0.09] bg-ink-panel p-5 transition-colors duration-500 hover:border-white/[0.16] sm:p-8 lg:p-9"
    >
      <div className="grid h-full gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-stretch">
        <ProjectVisual
          variant={project.visual}
          metric={project.metric}
          signal={project.signal}
          imageSrc={project.imageSrc}
          imageAlt={project.title}
        />

        <div className="flex h-full min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            <span>{String(index + 1).padStart(2, "0")} / {t.caseStudy}</span>
            <span>{project.year}</span>
          </div>

          <h3
            className={cn(
              "mt-5 font-semibold tracking-[-0.025em] text-zinc-50",
              "text-3xl sm:text-[2.35rem]",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-accent/90">{project.client}</p>
          <p className="mt-2 text-sm text-zinc-400">{project.role}</p>

          <p className="mt-5 text-base leading-7 text-zinc-300">
            {project.description}
          </p>

          <dl className="mt-6 grid gap-5 border-y border-white/[0.07] py-5 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t.constraint}</dt>
              <dd className="mt-2 text-sm leading-6 text-zinc-300">{project.challenge}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t.contributionLabel}</dt>
              <dd className="mt-2 text-sm leading-6 text-zinc-300">{project.contribution}</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-start gap-3 rounded-[6px] border border-emerald-400/15 bg-emerald-400/[0.04] p-3.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300/80" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/60">{t.outcome}</p>
              <p className="mt-1 text-sm font-medium text-zinc-200">{project.impact}</p>
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap content-start gap-x-4 gap-y-2 text-sm text-zinc-400">
            {project.stack.map((tag) => (
              <li key={tag} className="before:mr-2 before:text-accent/60 before:content-['/']">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-accent/75">
              <span className="h-px w-8 bg-accent/50" />
              {t.featuredLabel}
            </div>

            {project.links ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {project.links.website ? (
                  <a
                    href={project.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-[4px] border border-accent/35 bg-accent/[0.09] px-3.5 text-xs font-medium text-accent-soft transition hover:border-accent/60 hover:bg-accent/[0.15]"
                  >
                    {t.visitSite}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ) : null}
                {project.links.github ? (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-[4px] border border-white/[0.12] bg-white/[0.02] px-3.5 text-xs font-medium text-zinc-200 transition hover:border-white/[0.24] hover:bg-white/[0.05] hover:text-white"
                  >
                    <GitBranch className="size-3.5" />
                    {t.viewSource}
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

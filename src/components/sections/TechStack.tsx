"use client";

import { motion, useReducedMotion } from "motion/react";
import { toolkitGroups } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpItem, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const frontendStages = ["UI", "TYPE", "GPU", "SHIP"];

function FrontendCapabilityMap({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="relative mt-auto pt-10" aria-hidden="true">
      <div className="relative min-h-[220px] overflow-hidden border-y border-white/[0.08] bg-black/10">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(227,168,87,0.12),transparent_34%)]" />

        <div className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
          Render path / 01
        </div>
        <div className="absolute right-5 top-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-accent/55">
          <span className="size-1.5 bg-accent shadow-[0_0_10px_rgba(227,168,87,0.5)]" />
          60 FPS
        </div>

        <div className="absolute inset-x-5 top-14 grid h-20 grid-cols-[1.25fr_0.75fr] gap-3">
          <div className="relative border border-white/[0.09] bg-white/[0.015] p-3">
            <div className="mb-3 flex gap-1.5">
              <span className="size-1.5 bg-zinc-700" />
              <span className="size-1.5 bg-zinc-700" />
              <span className="size-1.5 bg-accent/70" />
            </div>
            <div className="space-y-2">
              <span className="block h-px w-[76%] bg-gradient-to-r from-accent/55 to-white/5" />
              <span className="block h-px w-[52%] bg-gradient-to-r from-white/25 to-transparent" />
              <span className="block h-px w-[66%] bg-gradient-to-r from-white/15 to-transparent" />
            </div>
            <span className="absolute bottom-3 right-3 h-7 w-10 border border-accent/15 bg-accent/[0.035]" />
          </div>

          <div className="relative grid place-items-center border border-white/[0.09] bg-white/[0.015]">
            <motion.span
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute size-12 border border-accent/25"
            />
            <motion.span
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute size-8 rotate-45 border border-white/15"
            />
            <span className="size-2 bg-accent shadow-[0_0_14px_rgba(227,168,87,0.45)]" />
          </div>
        </div>

        <div className="absolute inset-x-5 bottom-5">
          <div className="relative h-px bg-white/[0.1]">
            <motion.span
              initial={{ left: "0%" }}
              animate={reduce ? undefined : { left: ["0%", "100%"] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
              className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-accent shadow-[0_0_12px_rgba(227,168,87,0.6)]"
            />
          </div>
          <div className="mt-3 grid grid-cols-4">
            {frontendStages.map((stage, index) => (
              <div key={stage} className={index === frontendStages.length - 1 ? "text-right" : undefined}>
                <span className="font-mono text-[9px] tracking-[0.16em] text-zinc-400">
                  {String(index + 1).padStart(2, "0")} / {stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TechStack() {
  const { dict } = useLanguage();
  const t = dict.toolkit;
  const reduce = useReducedMotion();

  return (
    <section id="stack" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={t.title} copy={t.subhead} />

        <motion.div
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid overflow-hidden border-y border-white/[0.09] lg:grid-cols-12"
        >
          {toolkitGroups.map((group, index) => (
            <motion.article
              key={t.groups[index].title}
              variants={fadeUpItem}
              className={`group relative p-6 transition-colors hover:bg-white/[0.02] sm:p-7 ${
                index === 0
                  ? "flex min-h-[560px] flex-col border-b border-white/[0.09] bg-[radial-gradient(circle_at_0%_0%,rgba(227,168,87,0.09),transparent_55%)] lg:col-span-7 lg:row-span-2 lg:border-b-0 lg:border-r"
                  : "border-b border-white/[0.09] last:border-b-0 lg:col-span-5"
              }`}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="grid size-11 place-items-center border border-accent/20 bg-accent/[0.05] text-accent">
                  <group.icon className="size-5" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs tabular-nums text-zinc-500">0{index + 1}</span>
              </div>
              <h3 className={`font-semibold tracking-[-0.02em] text-zinc-100 ${index === 0 ? "mt-12 text-3xl" : "mt-7 text-xl"}`}>
                {t.groups[index].title}
              </h3>
              <p className={`mt-3 max-w-md leading-7 text-zinc-300 ${index === 0 ? "text-base" : "text-[15px]"}`}>
                {t.groups[index].summary}
              </p>
              <ul className={`flex flex-wrap gap-x-5 gap-y-3 border-t border-white/[0.08] ${index === 0 ? "mt-10 pt-7" : "mt-6 pt-5"}`}>
                {group.tools.map((tool) => (
                  <li key={tool} className="text-sm text-zinc-300 before:mr-2 before:text-accent/55 before:content-['/']">
                    {tool}
                  </li>
                ))}
              </ul>
              {index === 0 ? <FrontendCapabilityMap reduce={reduce} /> : null}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

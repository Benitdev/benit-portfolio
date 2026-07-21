"use client";

import { Activity, Gauge, Layers3, Server, Sparkles, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { stats } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpItem, staggerContainer } from "@/lib/motion";

const metricIcons = [Activity, Gauge, Users] as const;

const capabilityGroups = [
  { icon: Layers3, tools: ["React", "Next.js", "TypeScript", "Three.js", "GLSL"] },
  { icon: Server, tools: ["Golang", "Node.js", "PHP", "REST APIs", "SQL"] },
  { icon: Sparkles, tools: ["Storybook", "Tailwind", "Profiling", "Docker", "Agile"] },
];

export function ProofBand() {
  const { dict } = useLanguage();
  const t = dict.proof;
  const reduce = useReducedMotion();

  return (
    <section aria-label={t.badge} className="relative overflow-hidden border-y border-white/[0.07] bg-ink-soft/80">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-15" aria-hidden />

      <div className="section-inner relative px-5 py-16 sm:px-8 lg:px-0 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:items-end lg:gap-14">
          <motion.header
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-accent/80">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(227,168,87,0.55)]" />
              {t.badge}
            </div>
            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-50 sm:text-[2.5rem]">
              {t.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-zinc-300">{t.subhead}</p>
          </motion.header>

          <motion.dl
            initial={reduce ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid border-y border-white/[0.09] sm:grid-cols-2"
          >
            {stats.map((stat, index) => {
              const Icon = metricIcons[index];
              return (
                <motion.div
                  key={t.stats[index].label}
                  variants={fadeUpItem}
                  className={`group relative grid min-h-44 gap-5 p-6 transition-colors hover:bg-white/[0.02] ${
                    index === 0
                      ? "sm:col-span-2 sm:grid-cols-[auto_1fr] sm:items-center sm:border-b sm:border-white/[0.09]"
                      : index === 1
                        ? "border-b border-white/[0.09] sm:border-b-0 sm:border-r"
                        : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-10 place-items-center border border-accent/20 bg-accent/[0.06] text-accent">
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <dd className="text-4xl font-semibold tracking-[-0.045em] text-zinc-50 tabular-nums sm:text-5xl">
                      {stat.value}
                    </dd>
                  </div>
                  <div className={index === 0 ? "sm:border-l sm:border-white/[0.09] sm:pl-6" : ""}>
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent/75">
                      {t.stats[index].eyebrow}
                    </dt>
                    <p className="mt-2 text-base leading-6 text-zinc-300">{t.stats[index].label}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{t.stats[index].note}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="mt-12 grid border-t border-white/[0.08] lg:grid-cols-[0.5fr_1.5fr]"
        >
          <motion.div variants={fadeUpItem} className="py-7 lg:border-r lg:border-white/[0.08] lg:pr-8">
            <p className="text-base font-medium text-zinc-200">{t.capabilityNote}</p>
          </motion.div>
          <div className="grid sm:grid-cols-3">
            {capabilityGroups.map((group, index) => (
              <motion.div
                key={t.capabilityGroups[index]}
                variants={fadeUpItem}
                className="border-t border-white/[0.08] py-6 sm:border-l sm:border-t-0 sm:px-6"
              >
                <div className="flex items-center gap-2.5">
                  <group.icon className="size-4 text-accent" strokeWidth={1.7} />
                  <h3 className="text-[15px] font-medium text-zinc-200">{t.capabilityGroups[index]}</h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-zinc-400">{group.tools.join(" · ")}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { Activity, Gauge, Layers3, Server, Sparkles, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { stats } from "@/data/portfolio";
import { easeOut, fadeUpItem, staggerContainer } from "@/lib/motion";

const metricDetails = [
  {
    icon: Activity,
    eyebrow: "Production tenure",
    note: "Enterprise finance and B2B commerce",
    visual: "timeline",
  },
  {
    icon: Gauge,
    eyebrow: "Measured improvement",
    note: "Core workflow responsiveness",
    visual: "delta",
  },
  {
    icon: Users,
    eyebrow: "Delivery scale",
    note: "Cross-functional Agile collaboration",
    visual: "team",
  },
] as const;

const capabilityGroups = [
  {
    icon: Layers3,
    label: "Interface systems",
    tools: ["React", "Next.js", "TypeScript", "Three.js", "GLSL"],
  },
  {
    icon: Server,
    label: "Services & data",
    tools: ["Golang", "Node.js", "PHP", "REST APIs", "SQL"],
  },
  {
    icon: Sparkles,
    label: "Delivery craft",
    tools: ["Storybook", "Tailwind", "Profiling", "Docker", "Agile"],
  },
];

function EvidenceVisual({ type, reduce }: { type: (typeof metricDetails)[number]["visual"]; reduce: boolean | null }) {
  if (type === "timeline") {
    return (
      <div className="relative h-14" aria-hidden>
        <motion.span
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="absolute inset-x-0 top-4 h-px origin-left bg-gradient-to-r from-accent/70 via-accent/35 to-white/[0.08]"
        />
        <div className="relative grid grid-cols-4">
          {["2022", "2023", "2024", "NOW"].map((year, index) => (
            <motion.div
              key={year}
              initial={reduce ? false : { opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.16 + index * 0.1, ease: easeOut }}
              className="flex flex-col items-start"
            >
              <span
                className={`relative size-2 rounded-full border ${
                  index === 3
                    ? "border-accent bg-accent shadow-[0_0_14px_rgba(227,168,87,0.6)]"
                    : "border-accent/45 bg-ink-soft"
                }`}
              >
                {index === 3 ? <span className="absolute inset-[-5px] rounded-full border border-accent/20" /> : null}
              </span>
              <span className="mt-3 font-mono text-[8px] tracking-[0.12em] text-zinc-700">{year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "delta") {
    return (
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-3" aria-hidden>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: easeOut }}
          className="border-l border-white/[0.1] pl-3"
        >
          <span className="block font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-700">Baseline</span>
          <span className="mt-1 block text-lg font-medium tabular-nums text-zinc-500">100</span>
        </motion.div>
        <div className="flex items-center gap-1">
          <span className="h-px w-3 bg-white/[0.08]" />
          <motion.span
            initial={reduce ? false : { x: -3, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25, ease: easeOut }}
            className="font-mono text-[10px] text-accent/70"
          >
            -30%
          </motion.span>
          <span className="h-px w-3 bg-accent/30" />
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.14, ease: easeOut }}
          className="border-l border-accent/35 pl-3"
        >
          <span className="block font-mono text-[8px] uppercase tracking-[0.15em] text-accent/55">Optimized</span>
          <span className="mt-1 block text-lg font-medium tabular-nums text-accent-soft">70</span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-14 items-center justify-between gap-5" aria-hidden>
      <div className="grid grid-cols-8 gap-1.5">
        {Array.from({ length: 16 }, (_, index) => (
          <motion.span
            key={index}
            initial={reduce ? false : { opacity: 0, scale: 0 }}
            whileInView={{ opacity: index < 4 ? 0.95 : 0.42, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.04 * index, ease: easeOut }}
            className={`size-2 rounded-[2px] border ${
              index < 4 ? "border-accent/60 bg-accent/25" : "border-white/[0.12] bg-white/[0.025]"
            }`}
          />
        ))}
      </div>
      <div className="border-l border-white/[0.08] pl-4 text-right">
        <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-700">Squad topology</span>
        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-accent/60">4 disciplines</span>
      </div>
    </div>
  );
}

export function ProofBand() {
  const reduce = useReducedMotion();

  return (
    <section aria-label="Production proof and core capabilities" className="relative overflow-hidden border-y border-white/[0.07] bg-ink-soft/80">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-48 size-[34rem] rounded-full bg-accent/[0.055] blur-[120px]"
        aria-hidden
      />

      <div className="section-inner relative py-14 sm:py-16">
        <div className="grid gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <motion.header
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.65, ease: easeOut }}
            className="self-center px-5 sm:px-8 lg:px-0"
          >
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-accent/75">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(227,168,87,0.65)]" />
              Proof in production
            </div>
            <h2 className="mt-5 max-w-sm text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-50 sm:text-[2.5rem]">
              Outcomes that survived real users.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-500">
              Measured performance, shared foundations, and delivery experience from software used in daily operations.
            </p>
          </motion.header>

          <motion.dl
            initial={reduce ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid overflow-hidden border-y border-white/[0.08] sm:grid-cols-3 sm:border-y-0 sm:border-l"
          >
            {stats.map((stat, index) => {
              const detail = metricDetails[index];
              const Icon = detail.icon;

              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUpItem}
                  className="group relative flex min-h-64 flex-col border-b border-white/[0.08] px-5 py-6 transition-colors last:border-b-0 hover:bg-white/[0.015] sm:border-b-0 sm:border-r sm:px-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-9 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-zinc-500 transition-colors group-hover:border-accent/25 group-hover:text-accent">
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-zinc-700">0{index + 1}</span>
                  </div>

                  <dt className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-accent/65">{detail.eyebrow}</dt>
                  <dd className="mt-2 text-4xl font-semibold tracking-[-0.045em] text-zinc-50 tabular-nums sm:text-5xl">
                    {stat.value}
                  </dd>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{stat.label}</p>

                  <div className="mt-auto pt-7">
                    <EvidenceVisual type={detail.visual} reduce={reduce} />
                    <p className="mt-3 border-t border-white/[0.06] pt-3 text-[11px] leading-5 text-zinc-600">{detail.note}</p>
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
          className="grid px-5 pt-10 sm:px-8 lg:grid-cols-[0.45fr_1.55fr] lg:px-0"
        >
          <motion.div variants={fadeUpItem} className="pb-7 lg:pb-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/70">Capability map</p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-zinc-500">The tools are useful. How they connect is the real skill.</p>
          </motion.div>

          <div className="grid border-t border-white/[0.08] sm:grid-cols-3 lg:border-l lg:border-t-0">
            {capabilityGroups.map((group) => (
              <motion.div
                key={group.label}
                variants={fadeUpItem}
                className="border-b border-white/[0.08] py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6"
              >
                <div className="flex items-center gap-2.5">
                  <group.icon className="size-4 text-accent/80" strokeWidth={1.7} />
                  <h3 className="text-sm font-medium text-zinc-200">{group.label}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2.5">
                  {group.tools.map((tool) => (
                    <li key={tool} className="text-xs text-zinc-500 before:mr-2 before:text-accent/45 before:content-['/']">
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

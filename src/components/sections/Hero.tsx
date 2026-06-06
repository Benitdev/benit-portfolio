"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { stats } from "@/data/portfolio";
import { heroCopy } from "@/data/copy";
import { NeonButton } from "@/components/ui/NeonButton";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_42%,rgba(227,168,87,0.12),transparent_55%)]" />
  ),
});

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: 0.08 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-[100dvh] items-center overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:px-10"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_62%,rgba(10,10,11,0.94),transparent_42%),radial-gradient(circle_at_78%_38%,rgba(227,168,87,0.11),transparent_48%)]"
          aria-hidden
        />

        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <HeroCanvas />
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,0.88)_38%,rgba(10,10,11,0.35)_62%,transparent_88%)] lg:bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,0.92)_42%,rgba(10,10,11,0.4)_68%,transparent_92%)]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="max-w-xl lg:max-w-2xl">
            <motion.div
              custom={0}
              initial={reduce ? "visible" : "hidden"}
              animate="visible"
              variants={reveal}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-zinc-300"
            >
              <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(227,168,87,0.65)]" aria-hidden />
              {heroCopy.badge}
            </motion.div>

            <motion.h1
              custom={1}
              initial={reduce ? "visible" : "hidden"}
              animate="visible"
              variants={reveal}
              className="text-display mt-8 text-[2.65rem] sm:text-6xl lg:text-[4.25rem]"
            >
              {heroCopy.headline.split(heroCopy.highlight)[0]}
              <span className="bg-gradient-to-r from-accent-soft to-accent bg-clip-text text-transparent">
                {heroCopy.highlight}
              </span>
              {heroCopy.headline.split(heroCopy.highlight)[1]}
            </motion.h1>

            <motion.p
              custom={2}
              initial={reduce ? "visible" : "hidden"}
              animate="visible"
              variants={reveal}
              className="mt-6 max-w-lg text-pretty text-[17px] leading-8 text-zinc-400"
            >
              {heroCopy.subhead}
            </motion.p>

            <motion.div
              custom={3}
              initial={reduce ? "visible" : "hidden"}
              animate="visible"
              variants={reveal}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <NeonButton href="#projects">{heroCopy.primaryCta}</NeonButton>
              <NeonButton href="#contact" variant="secondary">
                {heroCopy.secondaryCta}
              </NeonButton>
            </motion.div>
          </div>
        </div>
      </section>

      <MetricsStrip />
    </>
  );
}

function MetricsStrip() {
  const reduce = useReducedMotion();

  return (
    <section aria-label="Key metrics" className="relative border-y border-white/[0.06] bg-ink-soft/80">
      <div className="section-inner">
        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid divide-y divide-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 px-2 py-8 sm:px-8 sm:py-10">
              <dt className="text-[13px] leading-6 text-zinc-500">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em] text-zinc-50 tabular-nums sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

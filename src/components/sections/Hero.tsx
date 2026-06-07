"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { stats } from "@/data/portfolio";
import { heroCopy } from "@/data/copy";
import { easeOut, staggerContainer, fadeUpItem, springSoft } from "@/lib/motion";
import { NeonButton } from "@/components/ui/NeonButton";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 animate-hero-glow bg-[radial-gradient(circle_at_58%_42%,rgba(227,168,87,0.12),transparent_55%)]" />
  ),
});

export function Hero() {
  const reduce = useReducedMotion();
  const [before, after] = heroCopy.headline.split(heroCopy.highlight);

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-[92dvh] items-center overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:px-10"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_62%,rgba(10,10,11,0.94),transparent_42%),radial-gradient(circle_at_78%_38%,rgba(227,168,87,0.11),transparent_48%)]"
          aria-hidden
        />

        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <HeroCanvas />
          <div
            className="pointer-events-none absolute bottom-10 right-8 hidden items-center gap-5 border-y border-white/[0.08] py-3 text-[10px] uppercase tracking-[0.16em] text-zinc-600 lg:flex"
            aria-hidden
          >
            <span className="text-accent/80">Runtime observatory</span>
            <span>30 fps budget</span>
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]" />
              Interactive
            </span>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.72),rgba(10,10,11,0.94))] lg:bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,0.92)_42%,rgba(10,10,11,0.4)_68%,transparent_92%)]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <motion.div
            initial={reduce ? "visible" : "hidden"}
            animate="visible"
            variants={staggerContainer}
            className="max-w-xl lg:max-w-2xl"
          >
            <motion.div
              variants={fadeUpItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-zinc-300 backdrop-blur-sm"
            >
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-accent shadow-[0_0_14px_rgba(227,168,87,0.7)]" />
              </span>
              {heroCopy.badge}
            </motion.div>

            <motion.h1
              variants={fadeUpItem}
              className="text-display mt-8 text-[2.65rem] sm:text-6xl lg:text-[4.25rem]"
            >
              {before}
              <motion.span
                className="bg-gradient-to-r from-accent-soft via-accent to-accent-soft bg-[length:200%_auto] bg-clip-text text-transparent animate-text-shimmer"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: easeOut }}
              >
                {heroCopy.highlight}
              </motion.span>
              {after}
            </motion.h1>

            <motion.p
              variants={fadeUpItem}
              className="mt-6 max-w-lg text-pretty text-[17px] leading-8 text-zinc-400"
            >
              {heroCopy.subhead}
            </motion.p>

            <motion.div variants={fadeUpItem} className="mt-10 flex flex-wrap items-center gap-3">
              <NeonButton href="#projects">{heroCopy.primaryCta}</NeonButton>
              <NeonButton href="#contact" variant="secondary">
                {heroCopy.secondaryCta}
              </NeonButton>
            </motion.div>
          </motion.div>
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
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="grid divide-y divide-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUpItem}
              whileHover={reduce ? undefined : { y: -3 }}
              transition={springSoft}
              className="flex flex-col gap-2 px-2 py-8 sm:px-8 sm:py-10"
            >
              <dt className="text-[13px] leading-6 text-zinc-500">{stat.label}</dt>
              <motion.dd
                initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ ...springSoft, delay: 0.08 + index * 0.07 }}
                className="text-3xl font-semibold tracking-[-0.03em] text-zinc-50 tabular-nums sm:text-4xl"
              >
                {stat.value}
              </motion.dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

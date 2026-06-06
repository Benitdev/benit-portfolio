"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profileSignals } from "@/data/portfolio";
import { aboutCopy } from "@/data/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={aboutCopy.title} copy={aboutCopy.subhead} />

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="spotlight-card glass-panel overflow-hidden rounded-2xl p-8"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
              event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
            }}
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_60px_-20px_rgba(227,168,87,0.35)]">
                <Image
                  src="/images/avatar-cyberpunk.png"
                  alt="Phan Van Thien"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50">Phan Van Thien</h3>
                <p className="mt-1 text-sm text-accent/90">Senior Frontend &amp; Full-stack Engineer</p>
                <p className="mt-5 max-w-prose text-[15px] leading-7 text-zinc-400">{aboutCopy.bio}</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {profileSignals.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-white/[0.12] hover:bg-white/[0.035]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{signal.label}</p>
                  <p className="mt-2 text-sm font-medium text-zinc-200">{signal.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_30%_20%,rgba(227,168,87,0.12),transparent_55%),#0e0e10] p-8"
          >
            <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent/80">{aboutCopy.focusLabel}</p>
              <ul className="mt-6 space-y-5">
                {aboutCopy.focusAreas.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-7 text-zinc-300">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

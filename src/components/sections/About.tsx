"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profileSignals } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpItem, springSoft, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { dict } = useLanguage();
  const t = dict.about;
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={t.title} copy={t.subhead} />

        <motion.div
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <motion.div
            variants={fadeUpItem}
            className="spotlight-card glass-panel overflow-hidden rounded-2xl p-8"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
              event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
            }}
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.04, rotate: 1 }}
                transition={springSoft}
                className="relative size-24 shrink-0 overflow-hidden rounded-lg border border-accent/30 bg-ink shadow-[0_20px_60px_-20px_rgba(227,168,87,0.48)]"
              >
                <Image
                  src="/images/avatar-gold-tech.png"
                  alt="Phan Van Thien"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </motion.div>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50">Phan Van Thien</h3>
                <p className="mt-1 text-sm text-accent/90">{t.roleLine}</p>
                <p className="mt-5 max-w-prose text-[15px] leading-7 text-zinc-400">{t.bio}</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {profileSignals.map((signal, index) => (
                <motion.div
                  key={signal.value}
                  whileHover={reduce ? undefined : { y: -2, borderColor: "rgba(255,255,255,0.14)" }}
                  transition={springSoft}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{t.signalLabels[index]}</p>
                  <p className="mt-2 text-sm font-medium text-zinc-200">{signal.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="relative overflow-hidden border-y border-white/[0.08] bg-[radial-gradient(circle_at_30%_20%,rgba(227,168,87,0.1),transparent_55%)] p-8"
          >
            <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent/80">{t.focusLabel}</p>
              <ul className="mt-6 space-y-5">
                {t.focusAreas.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-3 text-[14px] leading-7 text-zinc-300"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

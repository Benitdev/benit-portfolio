"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profileSignals } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpInView, fadeUpItem, staggerContainer } from "@/lib/motion";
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
          viewport={{ once: true, margin: "-70px" }}
          variants={staggerContainer}
          className="grid overflow-hidden border-y border-white/[0.09] lg:grid-cols-12"
        >
          <motion.article variants={fadeUpItem} className="py-8 lg:col-span-7 lg:border-r lg:border-white/[0.09] lg:pr-10">
            <div className="grid gap-7 sm:grid-cols-[10rem_1fr] sm:items-start">
              <motion.div
                whileHover={reduce ? undefined : { y: -3 }}
                className="relative aspect-[4/5] w-40 overflow-hidden rounded-[8px] border border-accent/30 bg-ink shadow-[0_28px_70px_-28px_rgba(227,168,87,0.48)]"
              >
                <Image
                  src="/images/avatar-gold-tech.webp"
                  alt="Phan Van Thien"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              </motion.div>

              <div>
                <h3 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-50">Phan Van Thien</h3>
                <p className="mt-2 text-base font-medium text-accent-soft">{t.roleLine}</p>
                <p className="mt-5 max-w-[48ch] text-base leading-7 text-zinc-300">{t.bio}</p>
              </div>
            </div>
          </motion.article>

          <motion.aside variants={fadeUpItem} className="border-t border-white/[0.09] py-8 lg:col-span-5 lg:border-t-0 lg:pl-10">
            <h3 className="text-lg font-semibold text-zinc-100">{t.focusLabel}</h3>
            <ol className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {t.focusAreas.map((item, index) => (
                <motion.li
                  key={item}
                  {...fadeUpInView(reduce, { index, distance: 10, duration: 0.45, stagger: 0.06, axis: "x" })}
                  className="grid grid-cols-[2rem_1fr] gap-3 py-4 text-[15px] leading-6 text-zinc-300"
                >
                  <span className="font-mono text-xs tabular-nums text-accent/75">0{index + 1}</span>
                  {item}
                </motion.li>
              ))}
            </ol>
          </motion.aside>

          <div className="grid border-t border-white/[0.09] sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {profileSignals.map((signal, index) => (
              <motion.div
                key={signal.value}
                variants={fadeUpItem}
                className="border-b border-white/[0.08] py-5 sm:border-r sm:px-5 lg:border-b-0 first:pl-0 last:border-r-0"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">{t.signalLabels[index]}</p>
                <p className="mt-2 text-[15px] font-medium text-zinc-200">{signal.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

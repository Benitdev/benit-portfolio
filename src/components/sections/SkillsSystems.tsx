"use client";

import { motion, useReducedMotion } from "motion/react";
import { principles } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpItem, staggerContainer } from "@/lib/motion";

export function SkillsSystems() {
  const { dict } = useLanguage();
  const t = dict.approach;
  const reduce = useReducedMotion();

  return (
    <section id="approach" className="section-shell overflow-hidden">
      <div className="section-inner">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-zinc-50 sm:text-[2.75rem]">
              {t.title}
            </h2>
            <p className="mt-5 max-w-sm text-pretty text-[15px] leading-7 text-zinc-400">{t.subhead}</p>
          </motion.div>

          <motion.div
            initial={reduce ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-70px" }}
            variants={staggerContainer}
            className="border-t border-white/[0.08]"
          >
            {principles.map((item, index) => (
              <motion.article
                key={index}
                variants={fadeUpItem}
                className="group border-b border-white/[0.08] py-8 transition-colors hover:bg-white/[0.012] sm:px-3"
              >
                <div className="flex items-start gap-5">
                  <span className="grid size-11 shrink-0 place-items-center border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors group-hover:border-accent/25 group-hover:text-accent">
                    <item.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{t.principleLabel} 0{index + 1}</p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-100">{t.principles[index].title}</h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-7 text-zinc-400">{t.principles[index].text}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import { toolkitGroups } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpItem, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  const { dict } = useLanguage();
  const t = dict.toolkit;
  const reduce = useReducedMotion();

  return (
    <section id="stack" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} copy={t.subhead} />

        <motion.div
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="border-y border-white/[0.08]"
        >
          {toolkitGroups.map((group, index) => (
            <motion.article
              key={index}
              variants={fadeUpItem}
              className="group grid gap-5 border-b border-white/[0.07] py-7 transition-colors last:border-b-0 hover:bg-white/[0.015] sm:grid-cols-[56px_0.7fr_1.3fr] sm:items-start sm:px-3"
            >
              <div className="flex items-center gap-3 sm:block">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">0{index + 1}</span>
                <group.icon className="mt-0 size-5 text-accent sm:mt-4" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">{t.groups[index].title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">{t.groups[index].summary}</p>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-3 pt-1">
                {group.tools.map((tool) => (
                  <li key={tool} className="text-sm text-zinc-300 before:mr-2 before:text-accent/50 before:content-['/']">
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

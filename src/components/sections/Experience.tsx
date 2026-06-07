"use client";

import { motion } from "motion/react";
import { timeline } from "@/data/portfolio";
import { experienceCopy } from "@/data/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={experienceCopy.title} copy={experienceCopy.subhead} />

        <div className="relative border-t border-white/[0.08]">
          <div>
            {timeline.map((item, index) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group grid gap-4 border-b border-white/[0.08] py-8 transition-colors hover:bg-white/[0.012] sm:grid-cols-[0.4fr_1.6fr] sm:px-3"
              >
                <div className="flex items-center gap-3 sm:items-start">
                  <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(227,168,87,0.4)]" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">{item.period}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">{item.role}</h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-7 text-zinc-400">{item.summary}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { timeline } from "@/data/portfolio";
import { experienceCopy } from "@/data/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-inner max-w-3xl">
        <SectionHeading title={experienceCopy.title} copy={experienceCopy.subhead} />

        <div className="relative pl-8">
          <div className="absolute bottom-2 left-[3px] top-2 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent" />
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl border border-transparent p-5 transition hover:border-white/[0.06] hover:bg-white/[0.015]"
              >
                <span className="absolute -left-[29px] top-7 size-2 rounded-full bg-accent ring-4 ring-ink" />
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">{item.period}</p>
                <h3 className="mt-2 text-lg font-semibold text-zinc-50">{item.role}</h3>
                <p className="mt-3 text-[14px] leading-7 text-zinc-400">{item.summary}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

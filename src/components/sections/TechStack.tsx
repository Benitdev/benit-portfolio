"use client";

import { motion } from "motion/react";
import { toolkitGroups } from "@/data/portfolio";
import { stackCopy } from "@/data/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  return (
    <section id="stack" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow={stackCopy.eyebrow} title={stackCopy.title} copy={stackCopy.subhead} />

        <div className="grid gap-4 lg:grid-cols-3">
          {toolkitGroups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="spotlight-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-panel p-7 transition hover:border-white/[0.14]"
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
                event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
              }}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/15"
                aria-hidden
              />
              <group.icon className="relative size-5 text-accent" strokeWidth={1.75} />
              <h3 className="relative mt-5 text-lg font-semibold text-zinc-100">{group.title}</h3>
              <p className="relative mt-2 text-[13px] leading-6 text-zinc-500">{group.summary}</p>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-[12px] text-zinc-300"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

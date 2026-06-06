"use client";

import { motion } from "motion/react";
import { principles } from "@/data/portfolio";
import { approachCopy } from "@/data/copy";

export function SkillsSystems() {
  return (
    <section id="approach" className="section-shell overflow-hidden">
      <div className="section-inner">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-zinc-50 sm:text-[2.75rem]">
              {approachCopy.title}
            </h2>
            <p className="mt-5 max-w-sm text-pretty text-[15px] leading-7 text-zinc-400">{approachCopy.subhead}</p>
          </motion.div>

          <div className="space-y-4">
            {principles.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight-card rounded-2xl border border-white/[0.08] bg-ink-panel p-7 transition hover:border-white/[0.13]"
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
                  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
                }}
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-zinc-400">
                    <item.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">{item.title}</h3>
                    <p className="mt-3 max-w-xl text-[14px] leading-7 text-zinc-400">{item.text}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { timeline } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experience"
          title="A focused path through real product engineering"
          copy="From frontend foundations to production software at KOZOCOM, my work has centered on reliable delivery, clear collaboration, and faster web systems."
        />

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-300 via-fuchsia-400 to-blue-400 sm:left-1/2" />
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className={`relative grid gap-5 pl-12 sm:grid-cols-2 sm:pl-0 ${index % 2 === 0 ? "" : "sm:[&>div]:col-start-2"}`}
              >
                <div className="absolute left-4 top-7 size-4 -translate-x-1/2 rounded-full border border-cyan-200 bg-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.8)] sm:left-1/2" />
                <GlassCard className="p-6" glow={index % 2 === 0 ? "cyan" : "magenta"}>
                  <p className="font-mono text-sm uppercase tracking-[0.28em] text-cyan-300">{item.period}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{item.summary}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

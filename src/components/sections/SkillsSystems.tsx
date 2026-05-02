"use client";

import { motion } from "motion/react";
import { systems } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SkillsSystems() {
  return (
    <section id="systems" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills / Systems"
          title="Strong where product quality meets engineering discipline"
          copy="My focus is practical: clean frontend architecture, dependable backend workflows, reusable UI systems, measurable performance wins, and clear collaboration."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard className="p-6">
            <div className="relative mx-auto aspect-square max-w-md rounded-full border border-cyan-300/20 bg-black/35">
              {[0, 1, 2].map((ring) => (
                <div
                  key={ring}
                  className="absolute rounded-full border border-white/10"
                  style={{ inset: `${14 + ring * 14}%` }}
                />
              ))}
              <div className="absolute inset-1/2 h-px w-[86%] -translate-x-1/2 bg-cyan-300/20" />
              <div className="absolute inset-1/2 h-[86%] w-px -translate-y-1/2 bg-fuchsia-300/20" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[14%] rounded-full border-t border-cyan-300 shadow-[0_0_28px_rgba(34,211,238,0.24)]"
              />
              <div className="absolute inset-[29%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),rgba(217,70,239,0.08)_52%,transparent_70%)]" />
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="font-mono text-4xl font-semibold text-white">90</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">delivery index</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-4">
            {systems.map((system, index) => (
              <motion.div
                key={system.name}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
              >
                <GlassCard className="p-4">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <system.icon className="size-5 text-cyan-300" />
                      <span className="font-medium text-white">{system.name}</span>
                    </div>
                    <span className="font-mono text-sm text-fuchsia-200">{system.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${system.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15 + index * 0.05, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400"
                    />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

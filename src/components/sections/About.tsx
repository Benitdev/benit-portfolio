"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profileSignals, principles, stats } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="A practical engineer with a performance edge"
          copy="I build scalable web applications, reusable component systems, and production features that are easy to maintain, fast to use, and aligned with business requirements."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -6 }}
          >
            <GlassCard className="p-6 sm:p-8" glow="violet">
              <div className="mb-8 flex items-center gap-5">
                <div className="relative size-24 overflow-hidden rounded-lg border border-cyan-300/30 bg-gradient-to-br from-cyan-300/15 to-fuchsia-400/15 shadow-[0_0_40px_rgba(34,211,238,0.18)] transition duration-500 group-hover/card:rotate-3 group-hover/card:scale-105">
                  <Image src="/images/avatar-cyberpunk.png" alt="Phan Van Thien" fill sizes="96px" className="object-cover saturate-125" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(34,211,238,0.25),transparent_35%),linear-gradient(135deg,transparent,rgba(217,70,239,0.22))]" />
                  <div className="absolute inset-0 border border-white/10" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Developer profile</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Frontend-focused Software Engineer</h3>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {profileSignals.map((signal) => (
                  <div key={signal.label} className="rounded-md border border-white/10 bg-black/30 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-cyan-300/[0.045]">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{signal.label}</p>
                    <p className="mt-2 text-lg font-semibold text-cyan-100">{signal.value}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <div className="grid gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                >
                  <GlassCard className="p-5 text-center">
                    <p className="text-4xl font-semibold text-white transition duration-300 group-hover/card:text-cyan-100 group-hover/card:[text-shadow:0_0_24px_rgba(34,211,238,0.35)]">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {principles.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 + index * 0.08 }}
                >
                  <GlassCard className="h-full p-5" glow={index === 1 ? "magenta" : "cyan"}>
                    <item.icon className="mb-4 size-6 text-cyan-300 transition duration-300 group-hover/card:scale-110 group-hover/card:text-fuchsia-200" />
                    <h3 className="text-lg font-semibold text-white transition group-hover/card:text-cyan-100">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

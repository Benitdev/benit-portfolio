"use client";

import { Send } from "lucide-react";
import { motion } from "motion/react";
import { socials } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something sharp."
          copy="Reach out for frontend engineering, full-stack web applications, UI systems, performance optimization, or product-focused delivery."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4 font-mono text-sm text-slate-300">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-yellow-300" />
              <span className="size-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-cyan-200">contact.sh</span>
            </div>

            <form className="grid gap-4">
              {["Name", "Email", "Project Brief"].map((label) => (
                <label key={label} className="grid gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">{label}</span>
                  {label === "Project Brief" ? (
                    <textarea
                      className="min-h-36 resize-none rounded-md border border-white/10 bg-black/45 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:shadow-[0_0_26px_rgba(34,211,238,0.16)]"
                      placeholder="Describe the product, feature, or system you want to build..."
                    />
                  ) : (
                    <input
                      className="h-12 rounded-md border border-white/10 bg-black/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:shadow-[0_0_26px_rgba(34,211,238,0.16)]"
                      placeholder={label === "Name" ? "Your name" : "you@example.com"}
                      type={label === "Email" ? "email" : "text"}
                    />
                  )}
                </label>
              ))}
              <button
                type="button"
                className="group mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-md border border-cyan-300/50 bg-cyan-300/10 px-5 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.18)] transition hover:bg-cyan-300/18"
              >
                Send Transmission
                <Send className="size-4 transition group-hover:translate-x-1" />
              </button>
            </form>
          </GlassCard>

          <div className="grid gap-6">
            <GlassCard className="p-6" glow="magenta">
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">Signal channels</p>
              <div className="mt-5 grid gap-3">
                {socials.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.06 }}
                    whileHover={{ x: 6 }}
                    className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.035] px-4 py-3 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100"
                  >
                    <span className="flex items-center gap-3">
                      <social.icon className="size-5" />
                      {social.label}
                    </span>
                    <span className="font-mono text-xs text-cyan-300">open</span>
                  </motion.a>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <p className="font-mono text-sm text-slate-400">$ availability --next</p>
              <p className="mt-4 text-3xl font-semibold text-white">Open for selective builds</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Best fit: React/Next.js applications, reusable UI systems, TypeScript frontends, API-connected workflows, and performance-focused refactors.
              </p>
              <div className="mt-6">
                <NeonButton href="mailto:benitdev@gmail.com" variant="secondary">
                  Start the Conversation
                </NeonButton>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ChevronDown, Cpu, Terminal } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { NeonButton } from "@/components/ui/NeonButton";
import { TerminalTyper } from "@/components/ui/TerminalTyper";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(34,211,238,0.16),transparent_36%)]" />,
});

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 py-28 sm:px-8 lg:px-10">
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(14,165,233,0.12),transparent_32%),linear-gradient(90deg,rgba(3,7,18,0.92),rgba(3,7,18,0.72)_45%,rgba(3,7,18,0.52))]" />
      <div className="absolute inset-0 grid-overlay opacity-70" />
      <div className="absolute inset-0 scanlines opacity-35" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200 backdrop-blur"
          >
            <Cpu className="size-4" />
            Cybernetic web systems
          </motion.div>

          <AnimatedText
            text="Software Engineer crafting high-performance digital systems"
            className="max-w-5xl text-balance text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-300"
          >
            I build resilient software, immersive interfaces, and production systems that feel fast, precise, and engineered for scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.72 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <NeonButton href="#projects">View Projects</NeonButton>
            <NeonButton href="#contact" variant="secondary">
              Contact Me
            </NeonButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-8"
          >
            <TerminalTyper />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <div className="relative ml-auto aspect-square max-w-lg rounded-lg border border-cyan-300/20 bg-black/25 p-5 shadow-[0_0_80px_rgba(34,211,238,0.12)] backdrop-blur">
            <div className="absolute -inset-px rounded-lg bg-gradient-to-br from-cyan-300/30 via-transparent to-fuchsia-400/30 opacity-80 blur-sm" />
            <div className="relative h-full rounded-md border border-white/10 bg-black/45 p-6">
              <div className="mb-5 flex items-center gap-2 text-cyan-200">
                <Terminal className="size-5" />
                <span className="font-mono text-sm uppercase tracking-[0.24em]">core telemetry</span>
              </div>
              <div className="space-y-4 font-mono text-sm">
                {["render.pipeline", "api.latency", "edge.cache", "webgl.scene", "deploy.status"].map((item, index) => (
                  <div key={item}>
                    <div className="mb-2 flex justify-between text-slate-300">
                      <span>{item}</span>
                      <span className="text-cyan-200">{92 + index}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${92 + index}%` }}
                        transition={{ duration: 1.1, delay: 0.8 + index * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-cyan-200/80">
        <ChevronDown className="size-6 animate-bounce" />
      </a>
    </section>
  );
}

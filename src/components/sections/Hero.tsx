"use client"

import dynamic from "next/dynamic"
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import { heroCopy } from "@/data/copy"
import { easeOut, fadeUpItem, staggerContainer } from "@/lib/motion"

const HeroCanvas = dynamic(
  () => import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 animate-hero-glow bg-[radial-gradient(circle_at_70%_42%,rgba(227,168,87,0.1),transparent_44%)]" />
    ),
  },
)

const specialties = [
  "Interface architecture",
  "WebGL systems",
  "Performance engineering",
]

export function Hero() {
  const reduce = useReducedMotion()
  const pointerX = useMotionValue(76)
  const pointerY = useMotionValue(38)
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.7 })
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.7 })
  const titleX = useTransform(smoothX, [0, 100], [-7, 7])
  const titleY = useTransform(smoothY, [0, 100], [-4, 4])
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(227, 168, 87, 0.095), transparent 68%)`

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 100)
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 100)
  }

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerX.set(76)
        pointerY.set(38)
      }}
      className="relative min-h-[100dvh] overflow-hidden border-b border-white/[0.07]"
    >
      <div
        className="pointer-events-none absolute inset-0 grid-bg opacity-28"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_38%,rgba(227,168,87,0.1),transparent_34%),linear-gradient(180deg,transparent_62%,#0a0a0b_100%)]"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: spotlight }}
        aria-hidden
      />
      <div
        className="hero-signal-sweep pointer-events-none absolute inset-x-0 top-[18%] z-[2] h-px"
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-0 top-[18%] lg:inset-y-0 lg:left-[45%] lg:right-0">
        <HeroCanvas />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.1)_30%,rgba(10,10,11,0.92)_78%,#0a0a0b)] lg:bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,0.98)_34%,rgba(10,10,11,0.72)_51%,rgba(10,10,11,0.08)_78%,transparent)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col px-5 pb-7 pt-28 sm:px-8 lg:px-10 lg:pb-8 lg:pt-32">
        <motion.div
          initial={reduce ? "visible" : "hidden"}
          animate="visible"
          variants={staggerContainer}
          className="flex flex-1 flex-col justify-center pb-52 lg:max-w-[56%] lg:pb-28"
        >
          <motion.div
            variants={fadeUpItem}
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent/80">
              <span className="relative flex size-2 items-center justify-center">
                <motion.span
                  animate={
                    reduce
                      ? undefined
                      : { opacity: [0.55, 0, 0], scale: [1, 2.8, 2.8] }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-full border border-accent"
                />
                <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(227,168,87,0.75)]" />
              </span>
              Available for selected roles
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600">
              <MapPin className="size-3.5" />
              Da Nang, Vietnam
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUpItem}
            className="mt-8"
            style={reduce ? undefined : { x: titleX, y: titleY }}
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
              Software engineer / 2026
            </span>
            <span className="mt-4 block text-[clamp(3.7rem,9vw,7.4rem)] font-semibold leading-[0.82] tracking-[-0.065em] text-zinc-50">
              Phan Van
              <br />
              <span className="animate-text-shimmer bg-gradient-to-r from-[#f5e8cf] via-accent-soft to-accent bg-[length:220%_100%] bg-clip-text text-transparent">
                Thien.
              </span>
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUpItem}
            className="relative mt-9 max-w-[46rem]"
          >
            <motion.span
              initial={reduce ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.15, delay: 0.55, ease: easeOut }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-accent/80 via-white/15 to-transparent"
              aria-hidden
            />
            <div className="grid border-b border-white/[0.08] sm:grid-cols-[1.08fr_0.92fr]">
              <div className="py-5 pr-5 sm:border-r sm:border-white/[0.08] sm:py-6 sm:pr-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent/65">
                  Engineering focus
                </span>
                <p className="mt-3 max-w-md text-balance text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.18] tracking-[-0.035em] text-zinc-100">
                  {heroCopy.statement}
                </p>
              </div>
              <div className="py-5 sm:py-6 sm:pl-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                  Production systems
                </span>
                <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-500">
                  {heroCopy.subhead}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">
                  <span>React / Next.js</span>
                  <span>WebGL</span>
                  <span>Typed services</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="mt-5 grid max-w-[34rem] gap-2 sm:grid-cols-2"
          >
            <motion.a
              href="#projects"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.985 }}
              className="group relative flex min-h-14 items-center justify-between overflow-hidden rounded-[4px] border border-accent/35 bg-accent/[0.07] px-3 pl-4 transition duration-300 hover:border-accent/60 hover:bg-accent/[0.11]"
            >
              <span className="hero-action-scan pointer-events-none absolute inset-y-0 -left-16 w-16 skew-x-[-18deg] bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
              <span className="relative flex items-center gap-3">
                <span className="font-mono text-[9px] tabular-nums text-accent/55">
                  01
                </span>
                <span className="text-sm font-medium text-zinc-100">
                  {heroCopy.primaryCta}
                </span>
              </span>
              <span className="relative flex size-8 items-center justify-center rounded-[3px] bg-accent text-[#171006] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <ArrowUpRight className="size-4" />
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.985 }}
              className="group flex min-h-14 items-center justify-between rounded-[4px] border border-white/[0.11] bg-white/[0.015] px-3 pl-4 transition duration-300 hover:border-white/[0.22] hover:bg-white/[0.035]"
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-[9px] tabular-nums text-zinc-700">
                  02
                </span>
                <span className="text-sm font-medium text-zinc-300 transition-colors duration-300 group-hover:text-white">
                  {heroCopy.secondaryCta}
                </span>
              </span>
              <span className="flex size-8 items-center justify-center rounded-[3px] border border-white/[0.1] text-zinc-500 transition duration-300 group-hover:border-accent/35 group-hover:text-accent">
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: easeOut }}
          className="relative grid overflow-hidden border-y border-white/[0.08] sm:grid-cols-[0.7fr_1.3fr]"
        >
          <span
            className="hero-rail-scan pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-accent/[0.09] to-transparent"
            aria-hidden
          />
          <a
            href="#projects"
            className="group relative flex items-center justify-between gap-4 border-b border-white/[0.08] py-4 transition-colors duration-500 hover:bg-white/[0.015] sm:border-b-0 sm:border-r sm:px-6"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-accent/70">
                Selected work
              </span>
              <span className="mt-1 block text-xs text-zinc-600">
                Production systems and measurable outcomes
              </span>
            </span>
            <ArrowDownRight className="size-4 text-zinc-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent" />
          </a>

          <div className="flex items-center gap-5 overflow-x-auto py-4 sm:pl-6">
            {specialties.map((item, index) => (
              <div
                key={item}
                className="group/specialty flex shrink-0 items-center gap-2.5"
              >
                <span className="font-mono text-[10px] tabular-nums text-zinc-700 transition-colors duration-300 group-hover/specialty:text-accent/70">
                  0{index + 1}
                </span>
                <span className="text-xs text-zinc-500 transition-colors duration-300 group-hover/specialty:text-zinc-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute right-7 top-28 hidden text-right font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-700 lg:block"
        aria-hidden
      >
        <span className="block text-accent/55">System artifact 01</span>
        <span className="mt-2 block">Pointer reactive / 30 fps</span>
      </div>
    </section>
  )
}

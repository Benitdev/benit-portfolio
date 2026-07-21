"use client"

import dynamic from "next/dynamic"
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import { useLanguage } from "@/i18n/LanguageProvider"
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

export function Hero() {
  const { dict } = useLanguage()
  const t = dict.hero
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

      <div className="absolute inset-x-0 bottom-[5%] top-[38%] opacity-75 sm:top-[32%] sm:opacity-85 lg:inset-y-0 lg:left-[43%] lg:right-0 lg:opacity-100">
        <HeroCanvas />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0a0a0b_0%,rgba(10,10,11,0.96)_38%,rgba(10,10,11,0.68)_64%,#0a0a0b_100%)] lg:bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,0.98)_34%,rgba(10,10,11,0.7)_50%,rgba(10,10,11,0.08)_74%,transparent)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col px-5 pb-8 pt-24 sm:px-8 lg:px-10">
        <motion.div
          initial={reduce ? "visible" : "hidden"}
          animate="visible"
          variants={staggerContainer}
          className="flex flex-1 flex-col justify-center pb-[38vh] sm:pb-[34vh] lg:max-w-[52%] lg:pb-12"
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
              {t.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-zinc-400">
              <MapPin className="size-3.5" />
              {t.location}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUpItem}
            className="mt-7"
            style={reduce ? undefined : { x: titleX, y: titleY }}
          >
            <span className="block text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-zinc-50">
              Phan Van
              <br />
              <span className="animate-text-shimmer bg-gradient-to-r from-[#f5e8cf] via-accent-soft to-accent bg-[length:220%_100%] bg-clip-text text-transparent">
                Thien.
              </span>
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUpItem}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5"
          >
            <span className="text-sm font-medium text-accent-soft">{t.identityRole}</span>
            <span className="hidden h-3.5 w-px bg-white/15 sm:block" aria-hidden />
            <span className="font-mono text-[13px] text-zinc-400">{t.identityStack}</span>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="relative mt-8 max-w-[42rem] border-t border-white/[0.1] pt-6"
          >
            <motion.span
              initial={reduce ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.15, delay: 0.55, ease: easeOut }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-accent/85 via-white/15 to-transparent"
              aria-hidden
            />
            <p className="max-w-xl text-balance text-[clamp(1.45rem,2.2vw,1.95rem)] font-medium leading-[1.2] tracking-[-0.03em] text-zinc-100">
              {t.statement}
            </p>
            <p className="mt-4 max-w-[58ch] text-base leading-7 text-zinc-300">
              {t.subhead}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="mt-6 grid max-w-[34rem] gap-2 sm:grid-cols-2"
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
                <span className="whitespace-nowrap text-[15px] font-medium text-zinc-100">
                  {t.primaryCta}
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
                <span className="whitespace-nowrap text-[15px] font-medium text-zinc-300 transition-colors duration-300 group-hover:text-white">
                  {t.secondaryCta}
                </span>
              </span>
              <span className="flex size-8 items-center justify-center rounded-[3px] border border-white/[0.1] text-zinc-400 transition duration-300 group-hover:border-accent/35 group-hover:text-accent">
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

      </div>

      <div
        className="pointer-events-none absolute right-7 top-24 hidden text-right font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 lg:block"
        aria-hidden
      >
        <span className="block text-accent/55">{t.artifactLabel}</span>
        <span className="mt-2 block">{t.artifactNote}</span>
      </div>

      <motion.div
        aria-hidden
        initial={reduce ? { opacity: 0.6 } : { opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: reduce ? 0 : 1.5, duration: 0.6 }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
      >
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="grid size-9 place-items-center rounded-full border border-white/15 text-accent"
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </motion.div>
    </section>
  )
}

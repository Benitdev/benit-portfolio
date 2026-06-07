"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { timeline } from "@/data/portfolio";
import { experienceCopy } from "@/data/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 42%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const signalTop = useTransform(progress, [0, 1], ["2%", "98%"]);
  const signalOpacity = useTransform(progress, [0, 0.04, 0.96, 1], [0, 1, 1, 0]);

  return (
    <section id="experience" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={experienceCopy.title} copy={experienceCopy.subhead} />

        <div ref={timelineRef} className="relative border-t border-white/[0.08]">
          <div
            aria-hidden
            className="absolute bottom-8 left-[7px] top-8 w-px bg-gradient-to-b from-transparent via-white/[0.12] to-transparent sm:left-[15px]"
          />
          <motion.div
            aria-hidden
            style={reduce ? { scaleY: 1 } : { scaleY: progress }}
            className="absolute bottom-8 left-[7px] top-8 w-px origin-top bg-gradient-to-b from-accent/30 via-accent to-accent/20 shadow-[0_0_14px_rgba(227,168,87,0.5)] sm:left-[15px]"
          />
          {!reduce && (
            <motion.div
              aria-hidden
              style={{ top: signalTop, opacity: signalOpacity }}
              className="pointer-events-none absolute left-[7px] z-20 -translate-x-1/2 -translate-y-1/2 sm:left-[15px]"
            >
              <span className="block size-2 rounded-full bg-accent-soft shadow-[0_0_0_4px_rgba(227,168,87,0.08),0_0_18px_5px_rgba(227,168,87,0.55)]" />
            </motion.div>
          )}

          <div className="relative">
            {timeline.map((item, index) => (
              <motion.article
                key={item.role}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group relative grid gap-4 border-b border-white/[0.08] py-8 pl-8 transition-colors hover:bg-white/[0.012] sm:grid-cols-[0.4fr_1.6fr] sm:pl-12 sm:pr-3"
              >
                <motion.span
                  aria-hidden
                  initial={reduce ? false : { scale: 0.65, opacity: 0.4 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-30% 0px -30% 0px" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="absolute left-[3px] top-[35px] z-10 size-[9px] rounded-full border border-accent/70 bg-ink shadow-[0_0_0_5px_rgba(227,168,87,0.06),0_0_16px_rgba(227,168,87,0.45)] sm:left-[11px]"
                />

                <div className="flex items-center sm:items-start">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">{item.period}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">{item.role}</h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-7 text-zinc-400">{item.summary}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

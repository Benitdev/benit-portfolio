"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { lineGrow, staggerContainer, fadeUpItem } from "@/lib/motion";

type SectionHeadingProps = {
  title: string;
  copy?: string;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, copy, align = "left", className }: SectionHeadingProps) {
  const centered = align === "center";
  const reduce = useReducedMotion();

  return (
    <motion.header
      initial={reduce ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-90px", amount: 0.35 }}
      variants={staggerContainer}
      className={cn("mb-10 max-w-[46rem] sm:mb-12", centered && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <motion.span
          variants={fadeUpItem}
          className="font-mono text-xs uppercase tracking-[0.16em] text-accent/85"
        >
          {eyebrow}
        </motion.span>
      ) : null}

      <motion.div
        variants={lineGrow}
        style={{ originX: centered ? 0.5 : 0 }}
        className={cn("mt-3 h-px w-12 bg-gradient-to-r from-accent/80 to-transparent", !eyebrow && "mt-0")}
      />

      <motion.h2
        variants={fadeUpItem}
        className={cn(
          "text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-50 sm:text-[2.5rem]",
          "mt-4",
        )}
      >
        {title}
      </motion.h2>

      {copy ? (
        <motion.p variants={fadeUpItem} className="mt-4 max-w-[64ch] text-pretty text-base leading-7 text-zinc-300">
          {copy}
        </motion.p>
      ) : null}
    </motion.header>
  );
}

"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  copy?: string;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, copy, align = "left", className }: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn("mb-14 max-w-2xl", centered && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent/80">{eyebrow}</span>
      ) : null}
      <h2
        className={cn(
          "text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-zinc-50 sm:text-[2.65rem]",
          eyebrow && "mt-4",
        )}
      >
        {title}
      </h2>
      {copy ? <p className="mt-5 text-pretty text-[15px] leading-7 text-zinc-400">{copy}</p> : null}
    </motion.header>
  );
}

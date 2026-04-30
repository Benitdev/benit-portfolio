"use client";

import { motion } from "motion/react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
};

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.42em] text-cyan-300">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold text-white sm:text-5xl">{title}</h2>
      {copy ? <p className="mt-5 text-base leading-7 text-slate-300">{copy}</p> : null}
    </motion.div>
  );
}

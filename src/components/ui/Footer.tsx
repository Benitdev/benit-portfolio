"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { socials } from "@/data/portfolio";
import { footerCopy } from "@/data/copy";
import { fadeUpItem, springSoft, staggerContainer } from "@/lib/motion";
import { NeonButton } from "@/components/ui/NeonButton";

export function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer className="relative px-5 pb-12 pt-16 sm:px-8 lg:px-10">
      <div className="section-inner">
        <motion.div
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="glass-panel overflow-hidden rounded-2xl p-8 sm:p-10"
        >
          <motion.div
            variants={fadeUpItem}
            className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-md">
              <p className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50">{footerCopy.headline}</p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{footerCopy.subhead}</p>
            </div>
            <NeonButton href="#contact">{footerCopy.cta}</NeonButton>
          </motion.div>

          <motion.div variants={fadeUpItem} className="hairline my-8" />

          <motion.div
            variants={fadeUpItem}
            className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-medium text-zinc-200">Phan Van Thien</p>
              <p className="mt-1 text-xs text-zinc-500">{footerCopy.role}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {socials.map((social) => (
                <motion.div key={social.label} whileHover={reduce ? undefined : { y: -2 }} transition={springSoft}>
                  <Link
                    href={social.href}
                    className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    <social.icon className="size-4" />
                    {social.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center text-xs text-zinc-600 sm:text-left"
        >
          © {new Date().getFullYear()} Phan Van Thien. {footerCopy.credit}
        </motion.p>
      </div>
    </footer>
  );
}

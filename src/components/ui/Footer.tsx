"use client";

import { motion, useReducedMotion } from "motion/react";
import { socials } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { dict } = useLanguage();
  const t = dict.footer;
  const reduce = useReducedMotion();

  return (
    <footer className="relative px-5 pb-10 pt-4 sm:px-8 lg:px-10">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-inner grid gap-7 border-t border-white/[0.1] py-8 sm:grid-cols-[1fr_auto] sm:items-end"
      >
        <div>
          <p className="text-lg font-semibold text-zinc-100">Phan Van Thien</p>
          <p className="mt-1 text-sm text-zinc-400">{t.role}</p>
          <p className="mt-4 text-xs text-zinc-500">© {new Date().getFullYear()} Phan Van Thien. {t.credit}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {socials.map((social, index) => {
            const isExternal = social.href.startsWith("http");
            return (
              <a
                key={social.href}
                href={social.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 transition-colors hover:text-accent"
              >
                <social.icon className="size-4" />
                {dict.socialLabels[index]}
              </a>
            );
          })}
        </div>
      </motion.div>
    </footer>
  );
}

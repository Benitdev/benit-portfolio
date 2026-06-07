"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export function Nav() {
  const { dict } = useLanguage();
  const t = dict.nav;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 py-3 sm:px-5 sm:py-4">
      <nav
        className={cn(
          "pointer-events-auto relative flex h-14 w-full max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-[6px] border transition-all duration-500",
          scrolled
            ? "border-white/[0.12] bg-ink/85 px-2 shadow-[0_18px_55px_-26px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
            : "border-white/[0.08] bg-ink/55 px-2 backdrop-blur-xl",
        )}
      >
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/80 via-white/[0.08] to-transparent" />
        <span className="pointer-events-none absolute bottom-0 left-0 h-px w-20 bg-accent/30" />

        <Link
          href="#home"
          aria-label={t.home}
          className="group flex h-10 shrink-0 items-center gap-3 px-2"
        >
          <span className="relative grid size-8 place-items-center overflow-hidden rounded-[3px] border border-accent/35 bg-accent/[0.08] font-mono text-[10px] font-semibold tracking-[0.08em] text-accent-soft transition-colors duration-300 group-hover:border-accent/60 group-hover:bg-accent/[0.14]">
            <span className="absolute left-0 top-0 size-1.5 border-l border-t border-accent" />
            <span className="absolute bottom-0 right-0 size-1.5 border-b border-r border-accent" />
            PVT
          </span>
          <span className="hidden sm:block">
            <span className="block text-[12px] font-semibold tracking-[-0.01em] text-zinc-100 transition-colors group-hover:text-white">
              Phan Van Thien
            </span>
            <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.18em] text-zinc-600">
              {t.role}
            </span>
          </span>
        </Link>

        <div className="hidden h-full items-center md:flex">
          {navLinks.map((link, index) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex h-full items-center gap-1.5 px-3 text-[12px] font-medium transition-colors duration-300 lg:px-4",
                  isActive ? "text-zinc-50" : "text-zinc-500 hover:text-zinc-200",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[7px] tabular-nums transition-colors duration-300",
                    isActive ? "text-accent" : "text-zinc-700 group-hover:text-accent/50",
                  )}
                >
                  0{index + 1}
                </span>
                {isActive ? (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-3 bottom-0 h-px bg-accent shadow-[0_0_10px_rgba(227,168,87,0.75)] lg:inset-x-4"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {t.links[index]}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <span className="hidden h-5 w-px bg-white/[0.08] lg:block" />
          <Link
            href="#contact"
            className="group hidden h-9 items-center gap-3 rounded-[3px] border border-accent/30 bg-accent/[0.07] pl-3 pr-1 text-[11px] font-medium text-accent-soft transition duration-300 hover:border-accent/55 hover:bg-accent/[0.12] sm:inline-flex"
          >
            {t.contact}
            <span className="grid size-7 place-items-center rounded-[2px] bg-accent text-[#171006] transition-transform duration-300 group-hover:rotate-3">
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
          <button
            type="button"
            aria-label={t.toggleMenu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid size-9 place-items-center rounded-[3px] border border-white/[0.08] text-zinc-300 transition hover:border-accent/30 hover:bg-accent/[0.06] hover:text-accent md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-panel pointer-events-auto absolute top-[72px] w-[calc(100%-1.5rem)] max-w-6xl rounded-[6px] p-2 backdrop-blur-xl md:hidden"
          >
            <div className="mb-1 flex items-center justify-between border-b border-white/[0.08] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-600">
              <span>{t.menuIndex}</span>
              <span className="text-accent/60">PVT / 2026</span>
            </div>
            {navLinks.map((link, index) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-[3px] px-3 py-3 text-sm transition-colors",
                    isActive
                      ? "bg-accent/[0.08] text-zinc-50"
                      : "text-zinc-300 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className={cn("font-mono text-[8px]", isActive ? "text-accent" : "text-zinc-700")}>0{index + 1}</span>
                    {t.links[index]}
                  </span>
                  {isActive ? <span className="h-px w-6 bg-accent" /> : null}
                </Link>
              );
            })}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1.5 flex items-center justify-between rounded-[3px] border border-accent/35 bg-accent/[0.08] px-3 py-2.5 text-sm font-medium text-accent-soft transition hover:bg-accent/[0.13]"
            >
              {t.contact}
              <span className="grid size-8 place-items-center rounded-[2px] bg-accent text-[#171006]">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>

            <div className="mt-1.5 flex items-center justify-between rounded-[3px] border border-white/[0.08] px-3 py-2.5">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-600">
                {dict.languageSwitcher.label}
              </span>
              <LanguageSwitcher />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

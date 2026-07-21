"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BenitLogo } from "@/components/ui/BenitLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { cn } from "@/lib/utils";

const sectionIds = [
  ...navLinks.map((link) => link.href.replace("#", "")),
  "endorsements",
  "contact",
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Nav() {
  const { dict } = useLanguage();
  const t = dict.nav;
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 20));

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

  // Escape, body scroll lock, focus trap, restore focus
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        toggleRef.current?.focus();
        wasOpen.current = false;
      }
      return;
    }

    wasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const getFocusable = () =>
      panel
        ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
            (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1,
          )
        : [];

    // Move focus into the panel once open
    requestAnimationFrame(() => {
      const items = getFocusable();
      items[0]?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const items = getFocusable();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const activeEl = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (activeEl === first || !panel.contains(activeEl)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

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

        <a
          href="#home"
          aria-label={t.home}
          className="group flex h-10 shrink-0 items-center gap-3 px-1.5 sm:px-2"
        >
          <BenitLogo
            variant="mark"
            className="size-8 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:size-9"
          />
          <span className="min-w-0 border-l border-white/[0.1] pl-3 md:hidden lg:block">
            <span className="block truncate text-[13px] font-semibold leading-4 tracking-[-0.01em] text-zinc-100 transition-colors group-hover:text-white">
              Phan Van Thien
            </span>
            <span className="mt-1 block font-mono text-[8px] uppercase leading-none tracking-[0.14em] text-zinc-400">
              {t.role}
            </span>
          </span>
        </a>

        <div className="hidden h-full items-center md:flex">
          {navLinks.map((link, index) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex h-full items-center gap-1.5 px-2.5 text-[13px] font-medium transition-colors duration-300 lg:px-3.5",
                  isActive ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-200",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[8px] tabular-nums transition-colors duration-300",
                    isActive ? "text-accent" : "text-zinc-700 group-hover:text-accent/50",
                  )}
                >
                  0{index + 1}
                </span>
                {isActive ? (
                  <motion.span
                    layoutId={reduce ? undefined : "nav-indicator"}
                    className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-accent shadow-[0_0_12px_rgba(227,168,87,0.8)] lg:inset-x-3.5"
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                ) : null}
                {t.links[index]}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <span className="hidden h-5 w-px bg-white/[0.08] lg:block" />
          <a
            href="#contact"
            aria-current={active === "contact" ? "page" : undefined}
            className={cn(
              "group hidden h-9 items-center gap-3 rounded-[3px] border pl-3 pr-1 text-[13px] font-medium transition duration-300 sm:inline-flex",
              active === "contact"
                ? "border-accent/60 bg-accent/[0.14] text-accent-soft"
                : "border-accent/30 bg-accent/[0.07] text-accent-soft hover:border-accent/55 hover:bg-accent/[0.12]",
            )}
          >
            {t.contact}
            <span className="grid size-7 place-items-center rounded-[2px] bg-accent text-[#171006] transition-transform duration-300 group-hover:rotate-3">
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-label={t.toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen((value) => !value)}
            className="grid size-9 place-items-center rounded-[3px] border border-white/[0.08] text-zinc-300 transition hover:border-accent/30 hover:bg-accent/[0.06] hover:text-accent md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            ref={panelRef}
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t.menuIndex}
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            className="glass-panel pointer-events-auto absolute top-[72px] w-[calc(100%-1.5rem)] max-w-6xl rounded-[6px] p-2 backdrop-blur-xl md:hidden"
          >
            <div className="mb-1 flex items-center justify-between border-b border-white/[0.08] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-500">
              <span>{t.menuIndex}</span>
              <span className="text-accent/60">benit / 2026</span>
            </div>
            {navLinks.map((link, index) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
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
                    <span className={cn("font-mono text-[8px]", isActive ? "text-accent" : "text-zinc-700")}>
                      0{index + 1}
                    </span>
                    {t.links[index]}
                  </span>
                  {isActive ? <span className="h-px w-6 bg-accent" /> : null}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              aria-current={active === "contact" ? "page" : undefined}
              className={cn(
                "mt-1.5 flex items-center justify-between rounded-[3px] border px-3 py-2.5 text-sm font-medium text-accent-soft transition",
                active === "contact"
                  ? "border-accent/60 bg-accent/[0.14]"
                  : "border-accent/35 bg-accent/[0.08] hover:bg-accent/[0.13]",
              )}
            >
              {t.contact}
              <span className="grid size-8 place-items-center rounded-[2px] bg-accent text-[#171006]">
                <ArrowUpRight className="size-4" />
              </span>
            </a>

            <div className="mt-1.5 flex items-center justify-between rounded-[3px] border border-white/[0.08] px-3 py-2.5">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-500">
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

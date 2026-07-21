"use client";

import { locales, localeNames } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, dict } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dict.languageSwitcher.label}
      className={cn(
        "flex items-center gap-0.5 rounded-[3px] border border-white/[0.08] p-1",
        className,
      )}
    >
      {locales.map((option) => {
        const isActive = option === locale;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLocale(option)}
            aria-pressed={isActive}
            title={localeNames[option]}
            className={cn(
              "min-h-9 min-w-9 rounded-[2px] px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors duration-200",
              isActive
                ? "bg-accent/[0.14] text-accent-soft"
                : "text-zinc-400 hover:text-zinc-200",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

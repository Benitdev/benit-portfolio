"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";

type BlogLanguageSwitcherProps = {
  locale: Locale;
  englishHref: string;
  vietnameseHref: string;
};

export function BlogLanguageSwitcher({ locale, englishHref, vietnameseHref }: BlogLanguageSwitcherProps) {
  const { setLocale } = useLanguage();

  useEffect(() => setLocale(locale), [locale, setLocale]);

  return (
    <div role="group" aria-label="Language" className="flex border border-white/[0.09] p-1 font-mono text-[10px] uppercase tracking-[0.12em]">
      <Link
        href={englishHref}
        hrefLang="en"
        onClick={() => setLocale("en")}
        aria-current={locale === "en" ? "page" : undefined}
        className={locale === "en" ? "bg-[#e3a857]/15 px-3 py-2 text-[#f0c283]" : "px-3 py-2 text-zinc-500 transition-colors hover:text-white"}
      >
        EN
      </Link>
      <Link
        href={vietnameseHref}
        hrefLang="vi"
        onClick={() => setLocale("vi")}
        aria-current={locale === "vi" ? "page" : undefined}
        className={locale === "vi" ? "bg-[#e3a857]/15 px-3 py-2 text-[#f0c283]" : "px-3 py-2 text-zinc-500 transition-colors hover:text-white"}
      >
        VI
      </Link>
    </div>
  );
}

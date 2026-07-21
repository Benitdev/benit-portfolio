import type { Locale } from "@/i18n/config";

export function formatPostDate(value: string, locale: Locale = "en") {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

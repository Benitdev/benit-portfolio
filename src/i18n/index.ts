import type { Locale } from "./config";
import type { Dictionary } from "./types";
import { en } from "./dictionaries/en";
import { vi } from "./dictionaries/vi";

export const dictionaries: Record<Locale, Dictionary> = { en, vi };

export type { Dictionary } from "./types";
export { locales, defaultLocale, localeNames, isLocale, LOCALE_STORAGE_KEY } from "./config";
export type { Locale } from "./config";

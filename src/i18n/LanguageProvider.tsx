"use client";

import "@/i18n/assertAlignment";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { dictionaries, type Dictionary } from "@/i18n";
import { defaultLocale, isLocale, LOCALE_STORAGE_KEY, type Locale } from "@/i18n/config";

// Locale lives in a tiny external store backed by localStorage. useSyncExternalStore
// renders the default on the server (and the first client paint, so hydration matches)
// then switches to the stored value — no setState-in-effect, no hydration mismatch.
let cached: Locale | null = null;
const listeners = new Set<() => void>();

function readStored(): Locale {
  try {
    const value = localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(value) ? value : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function getSnapshot(): Locale {
  if (cached === null) cached = readStored();
  return cached;
}

function getServerSnapshot(): Locale {
  return defaultLocale;
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      cached = isLocale(event.newValue) ? event.newValue : defaultLocale;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  listeners.add(onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    listeners.delete(onChange);
  };
}

function persistLocale(locale: Locale): void {
  cached = locale;
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
  listeners.forEach((listener) => listener());
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => persistLocale(next), []);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, setLocale, dict: dictionaries[locale] }),
    [locale, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

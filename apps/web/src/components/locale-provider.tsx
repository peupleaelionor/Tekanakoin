"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { t as translate, type Locale, type TranslationKey } from "@/i18n";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem("tekanakoin_locale");
    if (saved === "fr" || saved === "en" || saved === "ln") {
      setLocaleState(saved);
      document.documentElement.lang = saved === "ln" ? "ln" : saved;
    }
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale: (next) => {
        setLocaleState(next);
        window.localStorage.setItem("tekanakoin_locale", next);
        document.documentElement.lang = next === "ln" ? "ln" : next;
      },
      t: (key) => translate(key, locale),
    }),
    [locale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    return {
      locale: "fr" as Locale,
      setLocale: () => {},
      t: (key: TranslationKey) => translate(key, "fr"),
    };
  }
  return context;
}

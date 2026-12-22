"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS, type Locale, type TranslationKey } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "flowguard_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "ar" || saved === "en") {
          setLocaleState(saved);
          document.documentElement.lang = saved;
          document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
        }
      } catch {
        // Ignore storage access errors
      }
    });
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  const toggleLocale = () => {
    setLocale(locale === "en" ? "ar" : "en");
  };

  const t = (key: TranslationKey): string => {
    return TRANSLATIONS[locale][key] ?? TRANSLATIONS.en[key];
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      locale: "en",
      setLocale: () => {},
      toggleLocale: () => {},
      t: (key) => TRANSLATIONS.en[key],
    };
  }
  return ctx;
}

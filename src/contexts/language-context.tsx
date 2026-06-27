"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Locale, TranslationKey, loadTranslations } from "@/lib/i18n";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey | string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [translations, setTranslations] = useState(loadTranslations("es"));

  useEffect(() => {
    const saved = localStorage.getItem("wellness-language") as Locale | null;
    if (saved && (saved === "es" || saved === "en")) {
      setLocaleState(saved);
      setTranslations(loadTranslations(saved));
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    setTranslations(loadTranslations(newLocale));
    localStorage.setItem("wellness-language", newLocale);
  }, []);

  const t = useCallback(
    (key: TranslationKey | string) => (translations as Record<string, string>)[key] || key,
    [translations]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

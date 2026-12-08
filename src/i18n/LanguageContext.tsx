import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Language, BilingualText } from './types';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (item: BilingualText) => string;
  /** Formats ASCII digits (0–9) into Bengali numerals (০–৯) when lang === 'bn'. */
  n: (value: string | number) => string;
  isBn: boolean;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;
const BN_SUFFIX: Record<string, string> = { A: 'ক', B: 'খ', C: 'গ', D: 'ঘ', E: 'ঙ' };

export function toBnDigits(value: string | number): string {
  return String(value)
    .replace(/\d/g, (d) => BN_DIGITS[Number(d)])
    .replace(/\.([A-E])\b/g, (_, l: string) => `.${BN_SUFFIX[l] ?? l}`);
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'bd1971_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'bn') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'bn'
        ? '১৬ ডিসেম্বর — বাংলাদেশ: বিজয়ের পথে যাত্রা'
        : '16 December — BANGLADESH: A Journey to Victory';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'bn' : 'en'));
  }, []);

  const t = useCallback((item: BilingualText) => item[lang], [lang]);
  const n = useCallback(
    (value: string | number) => (lang === 'bn' ? toBnDigits(value) : String(value)),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, n, isBn: lang === 'bn' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

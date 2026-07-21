'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
import hi from '@/locales/hi.json';

type Locale = 'en' | 'es' | 'hi';
const dictionaries: Record<Locale, any> = { en, es, hi };

interface I18nContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export function I18nProvider({ children, initialLocale = 'en' }: { children: ReactNode, initialLocale?: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  // Simple nested key resolver (e.g., 'home.welcome')
  const t = (key: string): string => {
    const keys = key.split('.');
    let value = dictionaries[locale];
    for (const k of keys) {
      if (value[k] === undefined) return key; // Fallback to key if not found
      value = value[k];
    }
    return value as string;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}

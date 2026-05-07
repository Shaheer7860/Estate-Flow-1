'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from './en.json';

const dictionaries = { en };
const SUPPORTED_LOCALES = ['en'];
const DEFAULT_LOCALE = 'en';

const I18nContext = createContext({
  locale: DEFAULT_LOCALE,
  t: (key) => key,
  setLocale: () => {},
  locales: SUPPORTED_LOCALES,
});

/**
 * Resolve a dot-separated key from a dictionary.
 *   t('nav.properties') => dictionaries[locale].nav.properties
 */
function resolve(dict, key) {
  return key.split('.').reduce((obj, k) => obj?.[k], dict) ?? key;
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = localStorage.getItem('locale');
    if (stored && SUPPORTED_LOCALES.includes(stored)) setLocaleState(stored);
  }, []);

  const setLocale = useCallback((loc) => {
    if (!SUPPORTED_LOCALES.includes(loc)) return;
    setLocaleState(loc);
    localStorage.setItem('locale', loc);
  }, []);

  const t = useCallback((key) => resolve(dictionaries[locale] || dictionaries.en, key), [locale]);

  return (
    <I18nContext.Provider value={{ locale, t, setLocale, locales: SUPPORTED_LOCALES }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

import { useMemo } from 'react';
import { LanguageContext } from './createContext';
import { useStoredPreference } from '../hooks/useStoredPreference';
import en from '../locales/en.json';
import ro from '../locales/ro.json';
import ru from '../locales/ru.json'

const translations = { en, ro, ru };

export const LanguageProvider = ({ children }) => {
  const [preference, setLocale] = useStoredPreference('app_lang', 'en');
  const locale = Object.hasOwn(translations, preference) ? preference : 'en';

  const value = useMemo(() => ({
    locale,
    toggleLanguage: (lang) => {
      if (Object.hasOwn(translations, lang)) {
        setLocale(lang);
      }
    },
    t: (key) => translations[locale][key] || key
  }), [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
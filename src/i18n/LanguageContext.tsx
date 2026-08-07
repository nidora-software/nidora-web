import React, { createContext, useContext, useState, useCallback } from 'react';
import en from './en';
import tr from './tr';

export type Language = 'en' | 'tr';

type Translations = typeof en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const translations: Record<Language, Translations> = { en, tr };

function detectBrowserLanguage(): Language {
  // `userLanguage` is a legacy IE/Edge fallback that isn't in the DOM typings.
  const legacyLang = (navigator as Navigator & { userLanguage?: string }).userLanguage;
  const browserLang = navigator.language || legacyLang || '';
  if (browserLang.startsWith('tr')) return 'tr';
  return 'en';
}

function getStoredLanguage(): Language | null {
  const stored = localStorage.getItem('language');
  if (stored === 'en' || stored === 'tr') return stored;
  return null;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(
    () => getStoredLanguage() || detectBrowserLanguage()
  );

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language, Translations } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';
import { soundEngine } from '../hooks/useSoundEffects';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_lang') as Language;
      if (saved && (saved === 'es' || saved === 'en')) {
        return saved;
      }
      const browserLang = navigator.language.slice(0, 2);
      if (browserLang === 'es' || browserLang === 'en') {
        return browserLang as Language;
      }
    }
    return 'es';
  });

  const setLanguage = (lang: Language) => {
    soundEngine.playClick();
    setLangState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio_lang', lang);
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
      }}
    >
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

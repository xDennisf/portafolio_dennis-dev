import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, type Language, type Translations } from '../i18n/translations';
import { soundEngine } from '../hooks/useSoundEffects';

interface LanguageContextType {
  language: Language;
  t: Translations;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'portfolio_preferred_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
      // Detect browser language if not saved
      if (navigator.language && navigator.language.startsWith('en')) {
        return 'en';
      }
    }
    return 'es';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
      document.documentElement.lang = language;
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    soundEngine.playClick();
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    soundEngine.playClick();
    setLanguageState((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage, toggleLanguage }}>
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

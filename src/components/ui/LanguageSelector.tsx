import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { Language } from '../../i18n/translations';

interface LanguageSelectorProps {
  className?: string;
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  className = '',
  compact = false,
}) => {
  const { language, setLanguage } = useLanguage();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  if (compact) {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <select
          value={language}
          onChange={handleChange}
          aria-label="Seleccionar idioma"
          className="px-2 py-1 text-xs font-mono font-bold bg-[#c0c0c0] dark:bg-[#334155] text-black dark:text-white border border-t-[#808080] border-l-[#808080] border-b-white border-r-white cursor-pointer select-none focus:outline-none"
        >
          <option value="es" className="bg-[#c0c0c0] dark:bg-[#1e293b] text-black dark:text-white">🇪🇸 ES</option>
          <option value="en" className="bg-[#c0c0c0] dark:bg-[#1e293b] text-black dark:text-white">🇺🇸 EN</option>
        </select>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      <span className="text-[11px] font-bold font-sans text-gray-700 hidden sm:inline">
        Idioma:
      </span>
      <select
        value={language}
        onChange={handleChange}
        aria-label="Seleccionar idioma"
        className="px-1.5 py-0.5 text-xs font-mono font-bold bg-white text-black border border-t-[#808080] border-l-[#808080] border-b-white border-r-white shadow-[inset_1px_1px_0px_#000] cursor-pointer focus:outline-none"
      >
        <option value="es">🇪🇸 ES - Español</option>
        <option value="en">🇺🇸 EN - English</option>
      </select>
    </div>
  );
};
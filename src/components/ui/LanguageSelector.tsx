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
          className="px-1 py-0 text-[11px] font-mono font-bold bg-[#c0c0c0] text-black border border-t-[#808080] border-l-[#808080] border-b-white border-r-white cursor-pointer select-none focus:outline-none"
        >
          <option value="es">🇪🇸 ES</option>
          <option value="en">🇺🇸 EN</option>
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
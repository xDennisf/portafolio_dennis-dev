import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { Language } from '../../i18n/translations';

export interface LanguageSelectorProps {
  variant?: 'segmented' | 'tray' | 'select';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'segmented',
  className = '',
}) => {
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  if (variant === 'tray') {
    return (
      <button
        onClick={toggleLanguage}
        className={`px-1 py-0.5 bg-[#dfdfdf] hover:bg-white active:bg-[#a0a0a0] border border-t-white border-l-white border-b-[#808080] border-r-[#808080] text-[10px] font-bold text-black cursor-pointer uppercase flex items-center gap-0.5 select-none ${className}`}
        title={t.os.systemTray.langTooltip}
        aria-label={t.os.systemTray.langTooltip}
      >
        <span>🌐</span>
        <span>{language.toUpperCase()}</span>
      </button>
    );
  }

  if (variant === 'select') {
    return (
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className={`bg-[#dfdfdf] border border-t-[#808080] border-l-[#808080] border-b-white border-r-white text-xs font-mono px-1 py-0.5 cursor-pointer ${className}`}
        aria-label="Select Language"
      >
        <option value="es">Español (ES)</option>
        <option value="en">English (EN)</option>
      </select>
    );
  }

  // Default: Segmented (ES | EN)
  return (
    <div
      className={`flex items-center bg-[#c0c0c0] border border-[#808080] p-0.5 shadow-[inset_1px_1px_0px_#000] select-none ${className}`}
      title={language === 'es' ? 'Cambiar a Inglés' : 'Switch to Spanish'}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLanguage('es')}
        className={`px-1.5 py-0.5 text-[11px] font-bold font-mono cursor-pointer transition-none ${
          language === 'es'
            ? 'bg-[#000080] text-white border border-t-black border-l-black border-b-white border-r-white'
            : 'bg-[#c0c0c0] text-black hover:bg-[#dfdfdf]'
        }`}
        aria-pressed={language === 'es'}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-1.5 py-0.5 text-[11px] font-bold font-mono cursor-pointer transition-none ${
          language === 'en'
            ? 'bg-[#000080] text-white border border-t-black border-l-black border-b-white border-r-white'
            : 'bg-[#c0c0c0] text-black hover:bg-[#dfdfdf]'
        }`}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSelector;
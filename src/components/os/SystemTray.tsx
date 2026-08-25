import React from 'react';
import { useOS } from '../../context/OSContext';
import { useClock } from '../../hooks/useClock';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { Win98Icon } from '../ui/Win98Icon';
import { LanguageSelector } from '../ui/LanguageSelector';

export const SystemTray: React.FC = () => {
  const { isMuted, toggleMute } = useOS();
  const { time, dateTooltip } = useClock();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 px-2 py-0.5 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-[#c0c0c0] dark:bg-[#1e293b] text-xs font-mono select-none"
      title={dateTooltip}
    >
      {/* Theme Toggle in Tray */}
      <button
        onClick={toggleTheme}
        className="cursor-pointer hover:scale-110 px-0.5 flex items-center justify-center text-xs"
        title={isDark ? t.common.themeClassic : t.common.themeDark}
      >
        <span>{isDark ? '🌙' : '☀️'}</span>
      </button>

      {/* Compact Language Selector Dropdown in Tray */}
      <LanguageSelector compact />

      {/* Audio Mute/Unmute toggle */}
      <button
        onClick={toggleMute}
        className="cursor-pointer hover:scale-105 px-0.5 flex items-center justify-center"
        title={isMuted ? 'Sonido silenciado (clic para activar)' : 'Sonido activo (clic para silenciar)'}
      >
        <Win98Icon name={isMuted ? 'mute' : 'speaker'} size={16} />
      </button>

      {/* Real-time Clock */}
      <span className="text-black dark:text-gray-200 font-semibold text-[11px] whitespace-nowrap pl-0.5">
        {time || '11:39 PM'}
      </span>
    </div>
  );
};

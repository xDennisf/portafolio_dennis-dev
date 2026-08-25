import React from 'react';
import { useOS } from '../../context/OSContext';
import { useClock } from '../../hooks/useClock';
import { useTheme } from '../../context/ThemeContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { Win98Icon } from '../ui/Win98Icon';
import { LanguageSelector } from '../ui/LanguageSelector';
import { Monitor, Sun, Moon } from 'lucide-react';

export const SystemTray: React.FC = () => {
  const { isMuted, toggleMute } = useOS();
  const { time, dateTooltip } = useClock();
  const { isDark, toggleTheme } = useTheme();
  const { openOSSwitcher } = useOSTheme();

  return (
    <div
      className="flex items-center gap-2 px-2.5 py-1 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-[#c0c0c0] dark:bg-[#1e293b] text-xs font-mono select-none h-[30px]"
      title={dateTooltip}
    >
      {/* Switch OS in Tray (Monitor Icon) */}
      <button
        onClick={openOSSwitcher}
        className="cursor-pointer hover:scale-110 p-1 flex items-center justify-center text-[#000080] dark:text-[#38bdf8] hover:bg-black/5 dark:hover:bg-white/10 rounded"
        title="Cambiar Sistema Operativo (Windows 11, macOS, Ubuntu, Win98)"
        aria-label="Cambiar Sistema Operativo"
      >
        <Monitor size={15} />
      </button>

      {/* Theme Toggle in Tray */}
      <button
        onClick={toggleTheme}
        className="cursor-pointer hover:scale-110 p-1 flex items-center justify-center text-amber-600 dark:text-amber-300 hover:bg-black/5 dark:hover:bg-white/10 rounded"
        title={isDark ? "Cambiar a Modo Claro / Clásico" : "Cambiar a Modo Oscuro"}
        aria-label="Cambiar Tema"
      >
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      {/* Compact Language Selector Dropdown in Tray */}
      <LanguageSelector compact />

      {/* Audio Mute/Unmute toggle */}
      <button
        onClick={toggleMute}
        className="cursor-pointer hover:scale-105 px-0.5 flex items-center justify-center"
        title={isMuted ? 'Sonido silenciado (clic para activar)' : 'Sonido activo (clic para silenciar)'}
      >
        <Win98Icon name={isMuted ? 'mute' : 'speaker'} size={17} />
      </button>

      {/* Real-time Clock */}
      <span className="text-black dark:text-gray-200 font-bold text-xs whitespace-nowrap pl-1">
        {time || '11:39 PM'}
      </span>
    </div>
  );
};

import React, { useState } from 'react';
import { useOS } from '../../../context/OSContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { useOSTheme } from '../../../context/OSThemeContext';
import { soundEngine } from '../../../hooks/useSoundEffects';
import { Win98Icon } from '../../ui/Win98Icon';
import type { WindowId } from '../../../types/os';
import {
  Wifi,
  Volume2,
  Power,
  Moon,
  Sun,
  Sparkles,
  Grid,
  Monitor,
} from 'lucide-react';

export const UbuntuShell: React.FC = () => {
  const { windows, activeWindowId, openWindow, bringToFront, switchToLanding } = useOS();
  const { language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { openOSSwitcher } = useOSTheme();
  const [systemMenuOpen, setSystemMenuOpen] = useState(false);

  const isEs = language === 'es';

  const handleDockClick = (id: WindowId) => {
    soundEngine.playClick();
    const win = windows[id];
    if (win?.isOpen) {
      bringToFront(id);
    } else {
      openWindow(id);
    }
  };

  const now = new Date();
  const dateFormatted = now.toLocaleDateString(isEs ? 'es-ES' : 'en-US', {
    month: 'short',
    day: 'numeric',
  });
  const timeFormatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {/* Top Ubuntu GNOME Bar */}
      <div className="fixed top-0 left-0 right-0 h-7 ubuntu-topbar px-3 flex items-center justify-between z-40 select-none text-xs font-medium">
        {/* Left: Activities */}
        <button
          onClick={openOSSwitcher}
          className="px-2.5 py-0.5 rounded-full hover:bg-white/10 active:bg-white/20 transition-colors cursor-pointer text-white font-semibold flex items-center gap-1.5"
        >
          <span>{isEs ? 'Actividades' : 'Activities'}</span>
        </button>

        {/* Center: Date & Time Clock */}
        <div className="font-semibold cursor-pointer hover:text-orange-400 transition-colors">
          {dateFormatted} {timeFormatted}
        </div>

        {/* Right: Quick Settings Pill */}
        <div className="relative">
          <button
            onClick={() => {
              soundEngine.playClick();
              setSystemMenuOpen((prev) => !prev);
            }}
            className="flex items-center gap-2 px-2.5 py-0.5 rounded-full hover:bg-white/10 cursor-pointer"
          >
            <Wifi size={13} />
            <Volume2 size={13} />
            <Power size={13} />
          </button>

          {/* Ubuntu System Menu Dropdown */}
          {systemMenuOpen && (
            <div
              onClick={() => setSystemMenuOpen(false)}
              className="fixed inset-0 z-40 bg-transparent"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-8 right-2 w-64 bg-[#2b2b2b] text-white rounded-xl shadow-2xl border border-white/10 p-3 z-50 animate-fadeIn select-none text-xs space-y-3"
              >
                {/* Switch OS Entry */}
                <button
                  onClick={() => {
                    setSystemMenuOpen(false);
                    openOSSwitcher();
                  }}
                  className="w-full p-2 rounded-lg bg-[#e95420] text-white font-bold flex items-center justify-between cursor-pointer hover:brightness-110"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={14} />
                    <span>{isEs ? 'Cambiar Sistema Operativo' : 'Switch OS'}</span>
                  </span>
                  <span className="text-[10px] bg-black/30 px-1.5 py-0.5 rounded">Ubuntu</span>
                </button>

                {/* Toggles Row */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg bg-black/30 hover:bg-black/50 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isDark ? <Sun size={14} /> : <Moon size={14} />}
                    <span>{isDark ? 'Light' : 'Dark'}</span>
                  </button>

                  <button
                    onClick={() => setLanguage(isEs ? 'en' : 'es')}
                    className="p-2 rounded-lg bg-black/30 hover:bg-black/50 flex items-center justify-center gap-1.5 cursor-pointer font-bold"
                  >
                    <span>{language.toUpperCase()}</span>
                  </button>
                </div>

                <div className="border-t border-white/10 pt-2 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setSystemMenuOpen(false);
                      switchToLanding();
                    }}
                    className="text-xs text-orange-400 hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Monitor size={14} />
                    <span>{isEs ? 'Ver Web Portfolio' : 'Landing View'}</span>
                  </button>

                  <button
                    onClick={() => window.location.reload()}
                    className="text-xs text-red-400 hover:underline cursor-pointer"
                  >
                    {isEs ? 'Reiniciar' : 'Restart'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Left Vertical Ubuntu Launcher Dock */}
      <div className="fixed top-7 bottom-0 left-0 ubuntu-dock flex flex-col items-center py-2 z-30 select-none justify-between">
        <div className="flex flex-col items-center gap-2 w-full">
          {/* Top Ubuntu App / Landing Trigger */}
          <button
            onClick={switchToLanding}
            className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#e95420] to-[#77216f] flex items-center justify-center shadow cursor-pointer hover:scale-110 transition-transform mb-1"
            title={isEs ? 'Ir a la página principal' : 'Landing View'}
          >
            <Monitor size={20} className="text-white" />
          </button>

          {/* App Icons */}
          {[
            { id: 'about', name: 'About', icon: 'about' },
            { id: 'projects', name: 'Projects', icon: 'projects' },
            { id: 'paint', name: 'Paint', icon: 'paint' },
            { id: 'contact', name: 'Contact', icon: 'contact' },
            { id: 'clippy', name: 'Clippy', icon: 'clippy' },
          ].map((app) => {
            const win = windows[app.id as WindowId];
            const isOpen = win?.isOpen;
            const isActive = activeWindowId === app.id && isOpen && !win?.isMinimized;

            return (
              <button
                key={app.id}
                onClick={() => handleDockClick(app.id as WindowId)}
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer relative group ${
                  isActive
                    ? 'bg-white/20'
                    : 'hover:bg-white/10 hover:scale-105'
                }`}
                title={win?.title || app.name}
              >
                {/* Ubuntu Orange Running Dot on Left Edge */}
                {isOpen && (
                  <div
                    className={`absolute left-0.5 w-1 rounded-full transition-all ${
                      isActive ? 'h-5 bg-[#e95420]' : 'h-2 bg-orange-300'
                    }`}
                  />
                )}

                <div className="w-8 h-8 rounded-lg bg-white/90 dark:bg-slate-800 shadow flex items-center justify-center">
                  <Win98Icon name={app.icon} size={20} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom OS Switcher & App Grid Trigger */}
        <div className="flex flex-col items-center gap-2 w-full">
          <button
            onClick={openOSSwitcher}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow"
            title={isEs ? 'Cambiar Sistema Operativo' : 'Switch OS'}
          >
            <Sparkles size={20} />
          </button>

          <button
            onClick={openOSSwitcher}
            className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center text-gray-300 cursor-pointer transition-colors"
            title="Applications"
          >
            <Grid size={20} />
          </button>
        </div>
      </div>
    </>
  );
};

export default UbuntuShell;

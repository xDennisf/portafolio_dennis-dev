import React, { useState } from 'react';
import { useOS } from '../../../context/OSContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { useOSTheme } from '../../../context/OSThemeContext';
import { soundEngine } from '../../../hooks/useSoundEffects';
import { MacOSControlCenter } from './MacOSControlCenter';
import { MacOSLaunchpad } from './MacOSLaunchpad';
import { MacOSIcon } from '../../ui/MacOSIcon';
import type { WindowId } from '../../../types/os';
import {
  Wifi,
  Sliders,
  Moon,
  Sun,
  Sparkles,
} from 'lucide-react';

export const MacOSShell: React.FC = () => {
  const { windows, activeWindowId, openWindow, bringToFront, switchToLanding } = useOS();
  const { language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { openOSSwitcher } = useOSTheme();
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [launchpadOpen, setLaunchpadOpen] = useState(false);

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
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const timeFormatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {/* Top macOS Global Menu Bar */}
      <div className="fixed top-0 left-0 right-0 h-7 macos-menubar px-3 flex items-center justify-between z-40 select-none text-[13px] font-medium">
        {/* Left Side: Apple Logo + Menus */}
        <div className="flex items-center gap-4">
          {/* Apple Logo Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => {
                soundEngine.playClick();
                setAppleMenuOpen((prev) => !prev);
              }}
              className="px-1.5 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer text-sm font-bold"
              title="Apple Menu"
            >
              
            </button>

            {appleMenuOpen && (
              <div
                onClick={() => setAppleMenuOpen(false)}
                className="fixed inset-0 z-40 bg-transparent"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-6 left-0 w-56 bg-white/90 dark:bg-[#202020]/90 backdrop-blur-2xl border border-black/15 dark:border-white/15 rounded-xl shadow-2xl py-1 text-xs z-50 animate-fadeIn"
                >
                  <button
                    onClick={() => {
                      setAppleMenuOpen(false);
                      openWindow('about');
                    }}
                    className="w-full px-3 py-1.5 text-left hover:bg-blue-600 hover:text-white cursor-pointer"
                  >
                    {isEs ? 'Acerca de esta Mac' : 'About This Mac'}
                  </button>
                  <button
                    onClick={() => {
                      setAppleMenuOpen(false);
                      openOSSwitcher();
                    }}
                    className="w-full px-3 py-1.5 text-left hover:bg-blue-600 hover:text-white cursor-pointer font-bold text-blue-600 dark:text-blue-400"
                  >
                    ✨ {isEs ? 'Cambiar Sistema Operativo...' : 'Switch OS...'}
                  </button>

                  <div className="my-1 border-t border-black/10 dark:border-white/10" />

                  <button
                    onClick={() => {
                      setAppleMenuOpen(false);
                      switchToLanding();
                    }}
                    className="w-full px-3 py-1.5 text-left hover:bg-blue-600 hover:text-white cursor-pointer flex items-center justify-between"
                  >
                    <span>{isEs ? 'Ver Web Portfolio' : 'Landing View'}</span>
                    <span className="text-[10px] opacity-60">⌘L</span>
                  </button>

                  <div className="my-1 border-t border-black/10 dark:border-white/10" />

                  <button
                    onClick={() => window.location.reload()}
                    className="w-full px-3 py-1.5 text-left hover:bg-blue-600 hover:text-white cursor-pointer"
                  >
                    {isEs ? 'Reiniciar...' : 'Restart...'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Active Application Name in Bold */}
          <span className="font-bold cursor-pointer hover:opacity-80">
            {activeWindowId
              ? windows[activeWindowId]?.title || 'Finder'
              : 'Finder'}
          </span>

          <span className="hidden sm:inline-block hover:opacity-80 cursor-pointer">
            {isEs ? 'Archivo' : 'File'}
          </span>
          <span className="hidden sm:inline-block hover:opacity-80 cursor-pointer">
            {isEs ? 'Edición' : 'Edit'}
          </span>
          <span className="hidden md:inline-block hover:opacity-80 cursor-pointer">
            {isEs ? 'Ver' : 'View'}
          </span>
          <span className="hidden md:inline-block hover:opacity-80 cursor-pointer">
            {isEs ? 'Ventana' : 'Window'}
          </span>
          <span className="hidden lg:inline-block hover:opacity-80 cursor-pointer">
            {isEs ? 'Ayuda' : 'Help'}
          </span>
        </div>

        {/* Right Side: Status Icons & Control Center Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* OS Switcher Quick Icon */}
          <button
            onClick={openOSSwitcher}
            className="px-2 py-0.5 rounded-full bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center gap-1 font-bold text-xs cursor-pointer shrink-0"
            title={isEs ? 'Cambiar Sistema Operativo' : 'Switch OS'}
          >
            <Sparkles size={12} />
            <span className="hidden sm:inline">macOS</span>
          </button>

          {/* Language Switch */}
          <button
            onClick={() => setLanguage(isEs ? 'en' : 'es')}
            className="px-1.5 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer font-bold text-[11px] shrink-0"
          >
            {language.toUpperCase()}
          </button>

          {/* Dark Mode */}
          <button
            onClick={toggleTheme}
            className="px-1 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer shrink-0"
            title={isDark ? 'Light Mode' : 'Dark Mode'}
          >
            {isDark ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          <Wifi size={13} className="cursor-pointer shrink-0 hidden sm:block" />

          {/* Apple Control Center Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setControlCenterOpen((prev) => !prev);
            }}
            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer shrink-0"
            title="Control Center"
          >
            <Sliders size={13} />
          </button>

          {/* Date and Time (Compact on mobile) */}
          <div className="font-medium text-xs px-1 cursor-pointer shrink-0 whitespace-nowrap">
            <span className="hidden sm:inline">{dateFormatted} </span>
            <span>{timeFormatted}</span>
          </div>
        </div>
      </div>

      {/* Apple Control Center Overlay Dropdown */}
      <MacOSControlCenter
        isOpen={controlCenterOpen}
        onClose={() => setControlCenterOpen(false)}
      />

      {/* Full-Screen Launchpad */}
      <MacOSLaunchpad
        isOpen={launchpadOpen}
        onClose={() => setLaunchpadOpen(false)}
      />

      {/* Bottom Floating macOS Dock - Raised above mobile browser bars */}
      <div className="fixed bottom-14 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 select-none max-w-[96vw] overflow-visible pointer-events-auto">
        <div className="macos-dock flex items-center justify-center gap-1 sm:gap-2.5 px-2 py-1.5 sm:px-3.5 sm:py-2 overflow-visible shadow-2xl">
          {/* Finder / Web Portfolio */}
          <button
            onClick={switchToLanding}
            className="group relative flex flex-col items-center cursor-pointer transition-all duration-150 hover:-translate-y-2 sm:hover:-translate-y-3 hover:scale-110 sm:hover:scale-125 hover:z-50 focus:z-50 shrink-0"
            title={isEs ? 'Ir a la página principal (Finder)' : 'Landing Page (Finder)'}
          >
            <MacOSIcon name="finder" size={32} className="w-8 h-8 sm:w-11 sm:h-11" />
            <div className="w-1 h-1 rounded-full bg-black/40 dark:bg-white/40 mt-0.5 opacity-0" />
          </button>

          {/* Launchpad Icon */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setLaunchpadOpen(true);
            }}
            className="group relative flex flex-col items-center cursor-pointer transition-all duration-150 hover:-translate-y-2 sm:hover:-translate-y-3 hover:scale-110 sm:hover:scale-125 hover:z-50 focus:z-50 shrink-0"
            title="Launchpad"
          >
            <MacOSIcon name="launchpad" size={32} className="w-8 h-8 sm:w-11 sm:h-11" />
            <div className="w-1 h-1 rounded-full bg-transparent mt-0.5" />
          </button>

          {/* App Icons in Dock */}
          {[
            { id: 'about', iconName: 'notes', label: 'Sobre Mí (Notes)' },
            { id: 'projects', iconName: 'safari', label: 'Proyectos (Safari)' },
            { id: 'paint', iconName: 'paint', label: 'Lienzo (Paint)' },
            { id: 'contact', iconName: 'messages', label: 'Contacto (Messages)' },
            { id: 'clippy', iconName: 'siri', label: 'Asistente (Siri / Clippy)' },
          ].map((app) => {
            const win = windows[app.id as WindowId];
            const isOpen = win?.isOpen;
            const isActive = activeWindowId === app.id && isOpen && !win?.isMinimized;

            return (
              <button
                key={app.id}
                onClick={() => handleDockClick(app.id as WindowId)}
                className="group relative flex flex-col items-center cursor-pointer transition-all duration-150 hover:-translate-y-2 sm:hover:-translate-y-3 hover:scale-110 sm:hover:scale-125 hover:z-50 focus:z-50 shrink-0"
                title={win?.title || app.label}
              >
                <div
                  className={`transition-all ${
                    isActive ? 'scale-105 filter drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]' : ''
                  }`}
                >
                  <MacOSIcon name={app.iconName} size={32} className="w-8 h-8 sm:w-11 sm:h-11" />
                </div>
                {/* Active Indicator Dot under Dock item */}
                <div
                  className={`w-1 h-1 rounded-full mt-0.5 transition-all ${
                    isOpen ? 'bg-black dark:bg-white opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                />
              </button>
            );
          })}

          {/* Vertical Divider */}
          <div className="h-6 sm:h-8 w-[1px] bg-black/20 dark:bg-white/20 mx-0.5 sm:mx-1 mb-0.5 shrink-0" />

          {/* Switch OS Dock Icon (System Settings) */}
          <button
            onClick={openOSSwitcher}
            className="group relative flex flex-col items-center cursor-pointer transition-all duration-150 hover:-translate-y-2 sm:hover:-translate-y-3 hover:scale-110 sm:hover:scale-125 hover:z-50 focus:z-50 shrink-0"
            title={isEs ? 'Ajustes / Cambiar OS' : 'Settings / Switch OS'}
          >
            <MacOSIcon name="settings" size={32} className="w-8 h-8 sm:w-11 sm:h-11" />
            <div className="w-1 h-1 rounded-full bg-transparent mt-0.5" />
          </button>
        </div>
      </div>
    </>
  );
};

export default MacOSShell;

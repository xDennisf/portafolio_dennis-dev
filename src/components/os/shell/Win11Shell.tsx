import React, { useState } from 'react';
import { useOS } from '../../../context/OSContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { useOSTheme } from '../../../context/OSThemeContext';
import { soundEngine } from '../../../hooks/useSoundEffects';
import { Win11Icon } from '../../ui/Win11Icon';
import type { WindowId } from '../../../types/os';
import {
  Search,
  Wifi,
  Volume2,
  BatteryCharging,
  Power,
  Moon,
  Sun,
  Monitor,
  ChevronRight,
  Smartphone,
  ExternalLink,
  Download,
} from 'lucide-react';

export const Win11Shell: React.FC = () => {
  const { windows, activeWindowId, openWindow, bringToFront, switchToLanding } = useOS();
  const { language } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { openOSSwitcher } = useOSTheme();
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isEs = language === 'es';

  const toggleStart = () => {
    soundEngine.playClick();
    setIsStartOpen((prev) => !prev);
  };

  const handleTaskClick = (id: WindowId) => {
    soundEngine.playClick();
    const win = windows[id];
    if (win?.isOpen) {
      bringToFront(id);
    } else {
      openWindow(id);
    }
  };

  const handleAppLaunch = (id: WindowId) => {
    soundEngine.playWindowOpen();
    openWindow(id);
    setIsStartOpen(false);
  };

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const currentDate = new Date().toLocaleDateString([], { month: 'numeric', day: 'numeric', year: '2-digit' });

  // Pinned Apps in Windows 11 Start Menu
  const pinnedApps = [
    { id: 'projects', label: 'Microsoft Edge', sublabel: isEs ? 'Proyectos' : 'Projects', icon: 'edge', action: () => handleAppLaunch('projects') },
    { id: 'clippy', label: 'Microsoft 365', sublabel: 'Copilot', icon: 'copilot', action: () => handleAppLaunch('clippy') },
    { id: 'contact', label: 'Outlook (new)', sublabel: isEs ? 'Contacto' : 'Contact', icon: 'mail', action: () => handleAppLaunch('contact') },
    { id: 'linkedin', label: 'LinkedIn', sublabel: 'Dennis Fuentes', icon: 'linkedin', action: () => window.open('https://www.linkedin.com/in/dennis-fuentes-442065166/', '_blank') },
    { id: 'paint', label: 'Paint', sublabel: isEs ? 'Lienzo' : 'Canvas', icon: 'paint', action: () => handleAppLaunch('paint') },
    { id: 'about', label: isEs ? 'Bloc de notas' : 'Notepad', sublabel: isEs ? 'Sobre Mí' : 'About Me', icon: 'notepad', action: () => handleAppLaunch('about') },
    { id: 'explorer', label: isEs ? 'Explorador' : 'Explorer', sublabel: 'Portfolio', icon: 'explorer', action: () => { setIsStartOpen(false); switchToLanding(); } },
    { id: 'settings', label: isEs ? 'Configuración' : 'Settings', sublabel: isEs ? 'Cambiar OS' : 'Switch OS', icon: 'settings', action: () => { setIsStartOpen(false); openOSSwitcher(); } },
    { id: 'github', label: 'GitHub', sublabel: 'xDennisf', icon: 'github', action: () => window.open('https://github.com/xDennisf', '_blank') },
    { id: 'calculator', label: isEs ? 'Calculadora' : 'Calculator', sublabel: 'App', icon: 'calculator', action: () => handleAppLaunch('about') },
    { id: 'widgets', label: 'Widgets', sublabel: isEs ? 'Noticias' : 'News', icon: 'widgets', action: () => openOSSwitcher() },
    { id: 'cv', label: 'Dennis_CV.pdf', sublabel: isEs ? 'Descargar' : 'Download', icon: 'file', action: () => window.open('/cv.pdf', '_blank') },
  ];

  // Recommended Recent Items
  const recentItems = [
    { title: 'Weatherly_Dashboard.tsx', time: isEs ? 'Hace 2 h' : '2h ago', action: () => handleAppLaunch('projects') },
    { title: 'Dennis_Fuentes_CV_2026.pdf', time: isEs ? 'Hace 3 h' : '3h ago', action: () => window.open('/cv.pdf', '_blank') },
    { title: 'Retro_Windows98_Engine.ts', time: isEs ? 'Ayer' : 'Yesterday', action: () => handleAppLaunch('projects') },
    { title: 'Design_System_Mica.css', time: isEs ? 'Ayer' : 'Yesterday', action: () => handleAppLaunch('paint') },
    { title: 'Contact_Dennis_Message.msg', time: isEs ? 'Hace 2 d' : '2d ago', action: () => handleAppLaunch('contact') },
    { title: 'Portfolio_React_Vite.json', time: isEs ? 'Hace 3 d' : '3d ago', action: () => handleAppLaunch('about') },
  ];

  return (
    <>
      {/* Centered Windows 11 Start Menu Modal (Sun Valley / 24H2 Authentic Layout) */}
      {isStartOpen && (
        <div
          onClick={() => setIsStartOpen(false)}
          className="fixed inset-0 z-40 bg-transparent"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-14 left-1/2 -translate-x-1/2 flex items-stretch gap-3 z-50 animate-scaleUp select-none"
          >
            {/* MAIN START MENU PANEL */}
            <div className="w-[94vw] max-w-[620px] rounded-2xl bg-[#1e2530]/95 dark:bg-[#151c24]/95 text-white backdrop-blur-3xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden">
              {/* TOP SEARCH BAR */}
              <div className="p-5 pb-3">
                <div className="w-full bg-[#121820]/90 border border-white/10 hover:border-blue-500/50 rounded-full px-4 py-2 flex items-center justify-between transition-all focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <Search size={15} className="text-blue-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isEs ? 'Buscar aplicaciones, configuraciones y documentos' : 'Type here to search apps, settings, and documents'}
                      className="w-full bg-transparent border-none outline-none text-xs text-white placeholder:text-gray-400 min-w-0"
                    />
                  </div>
                  <Smartphone size={14} className="text-gray-400 shrink-0 ml-2" />
                </div>
              </div>

              {/* BODY: PINNED + RECOMMENDED */}
              <div className="px-5 pb-3 overflow-y-auto max-h-[64vh]">
                {/* 1. ANCLADO / PINNED SECTION */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-semibold text-gray-200">
                      {isEs ? 'Anclado' : 'Pinned'}
                    </span>
                    <button
                      onClick={() => openOSSwitcher()}
                      className="text-[11px] text-gray-300 hover:text-white font-medium flex items-center gap-1 cursor-pointer hover:underline px-2 py-0.5 rounded bg-white/5"
                    >
                      <span>{isEs ? 'Mostrar todo' : 'All apps'}</span>
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  {/* Pinned 6-col / 4-col Responsive Grid */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-y-3 gap-x-1 text-center">
                    {pinnedApps.map((app) => (
                      <button
                        key={app.id}
                        onClick={() => {
                          soundEngine.playClick();
                          app.action();
                        }}
                        className="flex flex-col items-center justify-start p-1.5 rounded-xl hover:bg-white/10 active:scale-95 transition-all cursor-pointer group"
                      >
                        <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform drop-shadow-md">
                          <Win11Icon name={app.icon} size={36} />
                        </div>
                        <span className="text-[10.5px] font-medium leading-tight truncate w-full text-gray-200 group-hover:text-white">
                          {app.label}
                        </span>
                        {app.sublabel && (
                          <span className="text-[9px] text-gray-400 leading-tight truncate w-full">
                            {app.sublabel}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. RECOMENDACIONES / RECOMMENDED SECTION */}
                <div>
                  <div className="flex items-center justify-between mb-2.5 px-1">
                    <span className="text-xs font-semibold text-gray-200">
                      {isEs ? 'Recomendaciones' : 'Recommended'}
                    </span>
                    <button
                      onClick={() => handleAppLaunch('projects')}
                      className="text-[11px] text-gray-300 hover:text-white font-medium flex items-center gap-1 cursor-pointer hover:underline px-2 py-0.5 rounded bg-white/5"
                    >
                      <span>{isEs ? 'Mostrar todo' : 'More'}</span>
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  {/* 2-column Recent File List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {recentItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          soundEngine.playClick();
                          item.action();
                        }}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer text-left group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Win11Icon name="file" size={24} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-medium text-gray-200 group-hover:text-white truncate">
                            {item.title}
                          </div>
                          <div className="text-[10px] text-gray-400">
                            {item.time}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* BOTTOM USER PROFILE & POWER BAR */}
              <div className="px-5 py-3 bg-[#151c24]/95 border-t border-white/10 flex items-center justify-between">
                {/* User Info */}
                <div className="flex items-center gap-2.5 cursor-pointer hover:bg-white/10 p-1.5 rounded-xl transition-colors">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 text-white font-bold flex items-center justify-center text-xs shadow-md border border-white/20">
                      DF
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#151c24]" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-semibold text-white leading-tight">Dennis fuentes</div>
                    <div className="text-[10px] text-gray-400 leading-tight">Junior FullStack Developer</div>
                  </div>
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-xl hover:bg-white/10 text-gray-300 hover:text-white cursor-pointer transition-colors"
                    title={isDark ? 'Modo Claro' : 'Modo Oscuro'}
                  >
                    {isDark ? <Sun size={15} /> : <Moon size={15} />}
                  </button>
                  <button
                    onClick={switchToLanding}
                    className="p-2 rounded-xl hover:bg-white/10 text-blue-400 hover:text-blue-300 cursor-pointer transition-colors"
                    title={isEs ? 'Vista Web Portfolio' : 'Landing View'}
                  >
                    <Monitor size={15} />
                  </button>
                  <button
                    onClick={() => window.location.reload()}
                    className="p-2 rounded-xl hover:bg-white/10 text-gray-300 hover:text-red-400 cursor-pointer transition-colors"
                    title={isEs ? 'Reiniciar' : 'Restart'}
                  >
                    <Power size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COMPANION PANEL (PHONE LINK / CONNECTIVITY - DESKTOP ONLY) */}
            <div className="hidden lg:flex flex-col w-[250px] rounded-2xl bg-[#1e2530]/95 dark:bg-[#151c24]/95 text-white backdrop-blur-3xl border border-white/10 p-5 justify-between shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              <div>
                {/* Visual Graphic */}
                <div className="w-full h-28 rounded-xl bg-gradient-to-tr from-purple-900/40 to-blue-900/40 border border-white/10 flex items-center justify-center p-3 mb-4 relative overflow-hidden">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-16 rounded-lg bg-slate-800 border-2 border-slate-600 shadow-xl flex flex-col items-center justify-between p-1">
                      <div className="w-3 h-0.5 bg-slate-500 rounded-full" />
                      <span className="text-[8px]">💬</span>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    </div>
                    <div className="w-20 h-14 rounded-lg bg-slate-900 border border-slate-700 p-1 flex flex-col justify-between shadow-lg">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      </div>
                      <div className="h-1.5 bg-blue-500/50 rounded" />
                      <div className="h-1 bg-white/20 rounded w-2/3" />
                    </div>
                  </div>
                </div>

                <h4 className="font-bold text-xs text-white mb-1.5 leading-snug">
                  {isEs ? 'Conecta con Dennis Fuentes' : 'Connect with Dennis'}
                </h4>
                <p className="text-[10px] text-gray-300 leading-relaxed mb-3">
                  {isEs
                    ? 'Desarrollador Junior FullStack listo para aportar valor en proyectos web modernos.'
                    : 'Junior FullStack Developer ready to deliver impactful web products.'}
                </p>

                {/* Device / Contact Buttons */}
                <div className="grid grid-cols-2 gap-1.5 mb-3">
                  <button
                    onClick={() => window.open('https://github.com/xDennisf', '_blank')}
                    className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <ExternalLink size={10} />
                    <span>GitHub</span>
                  </button>
                  <button
                    onClick={() => window.open('https://www.linkedin.com/in/dennis-fuentes-442065166/', '_blank')}
                    className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <ExternalLink size={10} />
                    <span>LinkedIn</span>
                  </button>
                </div>
              </div>

              {/* Bottom CV Action */}
              <button
                onClick={() => window.open('/cv.pdf', '_blank')}
                className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all active:scale-95"
              >
                <Download size={13} />
                <span>{isEs ? 'Descargar CV' : 'Download CV'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Windows 11 Centered Bottom Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 h-12 bg-[#1e2530]/90 dark:bg-[#151c24]/90 backdrop-blur-2xl border-t border-white/10 flex items-center justify-between px-3 z-30 select-none shadow-[0_-4px_16px_rgba(0,0,0,0.3)] text-white">
        {/* Left: Weather Widget */}
        <div className="hidden sm:flex items-center gap-2 text-xs text-gray-300 pl-2">
          <Win11Icon name="widgets" size={20} />
          <span className="font-semibold">22°C</span>
          <span className="text-[11px] text-gray-400">Sunny • GT</span>
        </div>

        {/* Center: Main Taskbar Icons Pill */}
        <div className="flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2 h-full py-1">
          {/* Windows 11 Start Button */}
          <button
            onClick={toggleStart}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              isStartOpen
                ? 'bg-blue-500/20 scale-95'
                : 'hover:bg-black/5 dark:hover:bg-white/10 hover:scale-105 active:scale-95'
            }`}
            title="Start"
          >
            <Win11Icon name="start" size={24} />
          </button>

          {/* Search Trigger */}
          <button
            onClick={toggleStart}
            className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-transform hover:scale-105 active:scale-95 cursor-pointer text-gray-600 dark:text-gray-300"
            title="Search"
          >
            <Win11Icon name="search" size={22} />
          </button>

          {/* Switch OS Quick Icon (Settings) */}
          <button
            onClick={openOSSwitcher}
            className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-blue-500/10 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            title={isEs ? 'Cambiar Sistema Operativo' : 'Switch OS'}
          >
            <Win11Icon name="settings" size={22} />
          </button>

          {/* Divider */}
          <div className="h-5 w-[1px] bg-gray-300 dark:bg-gray-700 mx-1" />

          {/* App Icons in Taskbar */}
          {[
            { id: 'about', icon: 'notepad' },
            { id: 'projects', icon: 'edge' },
            { id: 'paint', icon: 'paint' },
            { id: 'contact', icon: 'mail' },
            { id: 'clippy', icon: 'copilot' },
          ].map((app) => {
            const win = windows[app.id as WindowId];
            const isOpen = win?.isOpen;
            const isActive = activeWindowId === app.id && isOpen && !win?.isMinimized;

            return (
              <button
                key={app.id}
                onClick={() => (isOpen ? handleTaskClick(app.id as WindowId) : handleAppLaunch(app.id as WindowId))}
                className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                  isActive
                    ? 'bg-black/10 dark:bg-white/15 shadow-inner'
                    : 'hover:bg-black/5 dark:hover:bg-white/10 hover:scale-105 active:scale-95'
                }`}
                title={win?.title || app.id}
              >
                <Win11Icon name={app.icon} size={24} />
                {/* Windows 11 Running App Indicator Pill */}
                {isOpen && (
                  <div
                    className={`absolute bottom-1 h-0.5 rounded-full transition-all ${
                      isActive ? 'w-4 bg-blue-600 dark:bg-blue-400' : 'w-1.5 bg-gray-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right System Tray */}
        <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-200">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer">
            <Wifi size={14} />
            <Volume2 size={14} />
            <BatteryCharging size={14} />
          </div>

          <div className="text-right px-2 py-0.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer leading-tight">
            <div className="font-semibold text-[11px]">{currentTime}</div>
            <div className="text-[10px] text-gray-500 dark:text-gray-400">{currentDate}</div>
          </div>

          {/* Peek at Desktop line */}
          <button
            onClick={switchToLanding}
            className="w-1.5 h-7 border-l border-gray-300 dark:border-gray-700 hover:bg-blue-500 cursor-pointer ml-1"
            title={isEs ? 'Ir a la página principal' : 'Landing View'}
          />
        </div>
      </div>
    </>
  );
};

export default Win11Shell;

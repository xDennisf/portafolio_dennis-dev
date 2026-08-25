import React from 'react';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { SystemTray } from './SystemTray';
import { soundEngine } from '../../hooks/useSoundEffects';
import type { WindowId } from '../../types/os';
import { Win98Icon } from '../ui/Win98Icon';

export const Taskbar: React.FC = () => {
  const {
    windows,
    activeWindowId,
    isStartMenuOpen,
    toggleStartMenu,
    bringToFront,
    minimizeWindow,
    switchToLanding,
  } = useOS();
  const { t } = useLanguage();

  const handleTaskClick = (id: WindowId) => {
    soundEngine.playClick();
    const win = windows[id];
    if (win.isOpen && !win.isMinimized && activeWindowId === id) {
      minimizeWindow(id);
    } else {
      bringToFront(id);
    }
  };

  const openWindows = Object.values(windows).filter((w) => w.isOpen);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed bottom-0 left-0 right-0 h-8 bg-[#c0c0c0] dark:bg-[#1e293b] border-t-2 border-white dark:border-slate-600 flex items-center justify-between px-1 z-50 select-none shadow-[0_-1px_0_#808080]"
    >
      {/* Left: Start Button + Quick Launch + Task Tabs */}
      <div className="flex items-center gap-1 flex-1 overflow-x-auto h-full py-0.5">
        {/* Start Button */}
        <button
          onClick={toggleStartMenu}
          className={`h-full px-2 flex items-center gap-1.5 text-xs font-bold font-sans cursor-pointer transition-none ${
            isStartMenuOpen
              ? 'border border-t-black border-l-black border-b-white border-r-white bg-[#dfdfdf] dark:bg-[#0f172a] text-black dark:text-white shadow-[inset_1px_1px_0px_#000]'
              : 'border border-t-white border-l-white border-b-black border-r-black bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-black dark:text-white'
          }`}
        >
          <Win98Icon name="logo" size={16} />
          <span className="leading-none pt-0.5">Start</span>
        </button>

        {/* Quick Launch to Landing */}
        <button
          onClick={switchToLanding}
          className="h-full px-1.5 border border-transparent hover:border-t-white hover:border-l-white hover:border-b-black hover:border-r-black flex items-center justify-center cursor-pointer dark:hover:bg-[#334155]"
          title={t.common.viewLandingMode}
        >
          <Win98Icon name="explorer" size={16} />
        </button>

        {/* Vertical Divider */}
        <div className="h-5 w-[2px] bg-[#808080] border-r border-white dark:border-r-gray-600 mx-0.5" />

        {/* Task Tabs */}
        <div className="flex items-center gap-1 flex-1 overflow-x-auto h-full">
          {openWindows.map((win) => {
            const isActive = activeWindowId === win.id && !win.isMinimized;
            const title = t.os.windowTitles[win.id as keyof typeof t.os.windowTitles] || win.title;
            return (
              <button
                key={win.id}
                onClick={() => handleTaskClick(win.id)}
                className={`h-full max-w-[160px] px-2 flex items-center gap-1.5 text-xs truncate cursor-pointer text-left transition-none ${
                  isActive
                    ? 'border border-t-black border-l-black border-b-white border-r-white bg-[#dfdfdf] dark:bg-[#0f172a] text-black dark:text-white font-bold shadow-[inset_1px_1px_0px_#000]'
                    : 'border border-t-white border-l-white border-b-black border-r-black bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-black dark:text-gray-200'
                }`}
                title={title}
              >
                <Win98Icon name={win.iconName} size={15} />
                <span className="truncate text-[11px] font-sans pt-0.5">{title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: System Tray (Clock, Sound & Language Switcher) */}
      <SystemTray />
    </div>
  );
};

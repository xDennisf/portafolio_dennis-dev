import React from 'react';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import type { WindowId } from '../../types/os';
import { Win98Icon } from '../ui/Win98Icon';

export const StartMenu: React.FC = () => {
  const { isStartMenuOpen, openWindow, closeStartMenu, switchToLanding } = useOS();
  const { t } = useLanguage();

  if (!isStartMenuOpen) return null;

  const handleOpenApp = (id: WindowId) => {
    openWindow(id);
    closeStartMenu();
  };

  const handleSwitchToLanding = () => {
    closeStartMenu();
    switchToLanding();
  };

  const handleRestart = () => {
    soundEngine.playStartup();
    closeStartMenu();
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed bottom-10 left-0 z-50 flex bg-[#c0c0c0] dark:bg-[#1e293b] border-2 border-t-white border-l-white border-b-black border-r-black shadow-2xl select-none"
      style={{ width: '250px' }}
    >
      {/* Left Vertical Windows 98 Banner */}
      <div className="w-8 bg-gradient-to-t from-[#000080] via-[#1084d0] to-[#000080] dark:from-[#1e1b4b] dark:via-[#2563eb] dark:to-[#1e1b4b] flex items-end justify-center pb-3">
        <span
          className="text-white font-bold tracking-widest text-sm font-sans whitespace-nowrap"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}
        >
          {t.os.startMenu.banner}<span className="text-gray-300 font-normal">98</span>
        </span>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-1 text-xs">
        <button
          onClick={handleSwitchToLanding}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 bg-[#dfdfdf] dark:bg-[#0f172a] hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-white text-left cursor-pointer transition-none font-bold"
        >
          <Win98Icon name="explorer" size={22} />
          <span>{t.os.startMenu.landingView}</span>
        </button>

        <div className="my-1 border-t border-[#808080] border-b border-white dark:border-b-gray-700" />

        <button
          onClick={() => handleOpenApp('about')}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-gray-200 text-left cursor-pointer transition-none"
        >
          <Win98Icon name="about" size={22} />
          <span className="font-sans font-semibold">{t.os.startMenu.about}</span>
        </button>

        <button
          onClick={() => handleOpenApp('projects')}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-gray-200 text-left cursor-pointer transition-none"
        >
          <Win98Icon name="projects" size={22} />
          <span className="font-sans font-semibold">{t.os.startMenu.projects}</span>
        </button>

        <button
          onClick={() => handleOpenApp('paint')}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-gray-200 text-left cursor-pointer transition-none"
        >
          <Win98Icon name="paint" size={22} />
          <span className="font-sans font-semibold">{t.os.startMenu.paint}</span>
        </button>

        <button
          onClick={() => handleOpenApp('contact')}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-gray-200 text-left cursor-pointer transition-none"
        >
          <Win98Icon name="contact" size={22} />
          <span className="font-sans font-semibold">{t.os.startMenu.contact}</span>
        </button>

        <button
          onClick={() => handleOpenApp('clippy')}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-gray-200 text-left cursor-pointer transition-none"
        >
          <Win98Icon name="clippy" size={22} />
          <span className="font-sans font-semibold">{t.os.startMenu.clippy}</span>
        </button>

        <div className="my-1 border-t border-[#808080] border-b border-white dark:border-b-gray-700" />

        <button
          onClick={handleRestart}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] dark:hover:bg-[#2563eb] hover:text-white text-black dark:text-gray-200 text-left cursor-pointer transition-none"
        >
          <Win98Icon name="restart" size={22} />
          <span className="font-sans">{t.os.startMenu.restart}</span>
        </button>
      </div>
    </div>
  );
};

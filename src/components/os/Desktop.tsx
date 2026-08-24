import React from 'react';
import { DesktopIcon } from './DesktopIcon';
import { WindowManager } from './WindowManager';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { Win98Icon } from '../ui/Win98Icon';
import type { DesktopIconData } from '../../types/os';

export const Desktop: React.FC = () => {
  const { closeStartMenu, switchToLanding } = useOS();
  const { t } = useLanguage();

  const desktopIcons: DesktopIconData[] = [
    {
      id: 'icon-landing',
      title: t.os.desktopIcons.landing,
      iconName: 'explorer',
      action: 'open_landing',
    },
    {
      id: 'icon-user',
      title: t.os.desktopIcons.about,
      iconName: 'notepad',
      windowId: 'about',
    },
    {
      id: 'icon-portfolio',
      title: t.os.desktopIcons.portfolio,
      iconName: 'folder',
      windowId: 'projects',
    },
    {
      id: 'icon-paint',
      title: t.os.desktopIcons.paint,
      iconName: 'paint',
      windowId: 'paint',
    },
    {
      id: 'icon-contact',
      title: t.os.desktopIcons.contact,
      iconName: 'contact',
      windowId: 'contact',
    },
  ];

  const handleDesktopClick = () => {
    closeStartMenu();
  };

  return (
    <div
      onClick={handleDesktopClick}
      className="fixed inset-0 w-screen h-screen overflow-hidden select-none bg-[#008080] pb-8"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 80%)',
      }}
    >
      {/* Desktop Icons Row at the top left */}
      <div className="absolute top-3 left-3 flex flex-wrap items-start gap-4 z-0 pointer-events-auto max-w-xl">
        {desktopIcons.map((icon) => (
          <DesktopIcon key={icon.id} iconData={icon} />
        ))}
      </div>

      {/* Quick Return to Landing Page Button in Top Right */}
      <div className="absolute top-3 right-4 z-10 flex items-center gap-2">
        <button
          onClick={switchToLanding}
          className="px-2.5 py-1 text-xs font-bold border-2 border-t-white border-l-white border-b-black border-r-black bg-[#c0c0c0] active:border-t-black active:border-l-black active:border-b-white active:border-r-white hover:bg-white flex items-center gap-1.5 cursor-pointer shadow-md"
          title={t.common.viewLandingMode}
        >
          <Win98Icon name="explorer" size={16} />
          <span>{t.common.viewLandingMode}</span>
        </button>
      </div>

      {/* Retro Watermark / Subtitle */}
      <div className="absolute bottom-10 right-6 text-right pointer-events-none opacity-20 text-white select-none">
        <div className="text-3xl font-bold font-serif">Windows 98</div>
        <div className="text-xs font-mono">Full Screen Edition</div>
      </div>

      {/* Windows Layer */}
      <WindowManager />
    </div>
  );
};

import React from 'react';
import { DesktopIcon } from './DesktopIcon';
import { WindowManager } from './WindowManager';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import type { DesktopIconData } from '../../types/os';

export const Desktop: React.FC = () => {
  const { closeStartMenu } = useOS();
  const { t, language } = useLanguage();

  const desktopIcons: DesktopIconData[] = [
    {
      id: 'icon-landing',
      title: t.os.desktopIcons.landing,
      iconName: 'explorer',
      action: 'open_landing',
    },
    {
      id: 'icon-about',
      title: t.os.desktopIcons.about,
      iconName: 'notepad',
      windowId: 'about',
    },
    {
      id: 'icon-projects',
      title: t.os.desktopIcons.portfolio,
      iconName: 'projects',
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
      className="fixed inset-0 w-screen h-screen overflow-hidden select-none bg-[#008080] dark:bg-[#0b0f19] pb-8"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 80%)',
        touchAction: 'none',
        overscrollBehavior: 'none',
      }}
    >
      {/* Desktop Icons Container */}
      <div className="absolute top-4 left-4 z-0 pointer-events-auto flex flex-row flex-wrap sm:flex-col sm:flex-wrap gap-3 max-h-[calc(100vh-80px)] items-start content-start">
        {desktopIcons.map((icon) => (
          <DesktopIcon key={icon.id} iconData={icon} />
        ))}
      </div>

      {/* Iconic "Activar Windows" Watermark */}
      <div className="absolute bottom-10 right-3 sm:right-6 text-right pointer-events-none opacity-45 text-white select-none font-sans leading-snug">
        <div className="text-sm sm:text-base font-normal tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          {language === 'es' ? 'Activar Windows' : 'Activate Windows'}
        </div>
        <div className="text-[10px] sm:text-xs text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          {language === 'es'
            ? 'Ve a Configuración para activar Windows.'
            : 'Go to Settings to activate Windows.'}
        </div>
      </div>

      {/* Windows Layer */}
      <WindowManager />
    </div>
  );
};

export default Desktop;

import React from 'react';
import { DesktopIcon } from './DesktopIcon';
import { WindowManager } from './WindowManager';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { useTheme } from '../../context/ThemeContext';
import { Win11Shell } from './shell/Win11Shell';
import { MacOSShell } from './shell/MacOSShell';
import { UbuntuShell } from './shell/UbuntuShell';
import { Taskbar } from './Taskbar';
import { StartMenu } from './StartMenu';
import { OSSwitcherModal } from './OSSwitcherModal';
import type { DesktopIconData } from '../../types/os';

export const Desktop: React.FC = () => {
  const { closeStartMenu } = useOS();
  const { t, language } = useLanguage();
  const { activeOS, isTransitioning } = useOSTheme();
  const { isDark } = useTheme();

  const isEs = language === 'es';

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
    {
      id: 'icon-switcher',
      title: isEs ? 'Cambiar OS' : 'Switch OS',
      iconName: 'display',
      action: 'open_os_switcher',
    },
  ];

  const handleDesktopClick = () => {
    closeStartMenu();
  };

  // Get OS-specific wallpaper styling
  const getWallpaperClasses = () => {
    if (activeOS === 'win11') {
      return isDark
        ? 'bg-gradient-to-br from-[#0b132b] via-[#1c2541] to-[#0a0e17]'
        : 'bg-gradient-to-br from-[#e0e7ff] via-[#c7d2fe] to-[#a5b4fc]';
    }
    if (activeOS === 'macos') {
      return isDark
        ? 'bg-gradient-to-tr from-[#1e1b4b] via-[#312e81] to-[#090d16]'
        : 'bg-gradient-to-tr from-[#fbcfe8] via-[#c084fc] to-[#60a5fa]';
    }
    if (activeOS === 'ubuntu') {
      return 'bg-gradient-to-br from-[#77216f] via-[#5e2750] to-[#2c001e]';
    }
    // Windows 98 Default
    return isDark ? 'bg-[#0b0f19]' : 'bg-[#008080]';
  };

  const getWallpaperStyle = () => {
    if (activeOS === 'win11') {
      return {
        backgroundImage: isDark
          ? 'radial-gradient(circle at 50% 30%, rgba(59, 130, 246, 0.25) 0%, rgba(99, 102, 241, 0.1) 40%, transparent 80%)'
          : 'radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.6) 0%, rgba(147, 197, 253, 0.4) 50%, transparent 80%)',
      };
    }
    if (activeOS === 'macos') {
      return {
        backgroundImage: isDark
          ? 'radial-gradient(circle at 70% 20%, rgba(236, 72, 153, 0.2) 0%, rgba(99, 102, 241, 0.25) 50%, transparent 80%)'
          : 'radial-gradient(circle at 70% 20%, rgba(254, 205, 211, 0.7) 0%, rgba(192, 132, 252, 0.4) 50%, transparent 80%)',
      };
    }
    if (activeOS === 'ubuntu') {
      return {
        backgroundImage:
          'radial-gradient(circle at 15% 25%, rgba(233, 84, 32, 0.4) 0%, transparent 50%), radial-gradient(circle at 85% 75%, rgba(119, 33, 111, 0.6) 0%, transparent 60%)',
      };
    }
    return {
      backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 80%)',
    };
  };

  return (
    <div
      onClick={handleDesktopClick}
      className={`fixed inset-0 w-screen h-screen overflow-hidden select-none transition-all duration-300 ${getWallpaperClasses()}`}
      style={{
        ...getWallpaperStyle(),
        touchAction: 'none',
        overscrollBehavior: 'none',
      }}
    >
      {/* OS Transition Screen Overlay */}
      {isTransitioning && (
        <div className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center animate-fadeIn text-white select-none">
          <div className="text-5xl mb-4 animate-bounce">
            {activeOS === 'win11' ? '💻' : activeOS === 'macos' ? '🍎' : activeOS === 'ubuntu' ? '🐧' : '🪟'}
          </div>
          <div className="text-sm font-semibold tracking-wider uppercase animate-pulse">
            {isEs ? 'Iniciando Sistema Operativo...' : 'Booting Operating System...'}
          </div>
        </div>
      )}

      {/* Desktop Icons Container */}
      <div
        className={`absolute z-0 pointer-events-auto grid grid-cols-3 sm:flex sm:flex-col sm:flex-wrap gap-2.5 sm:gap-3 max-h-[calc(100vh-160px)] items-start justify-items-center w-full sm:w-auto px-2 sm:px-0 transition-all ${
          activeOS === 'macos'
            ? 'top-9 sm:top-10 left-0 sm:left-4'
            : activeOS === 'ubuntu'
            ? 'top-9 sm:top-10 left-0 sm:left-16'
            : 'top-4 left-0 sm:left-4'
        }`}
      >
        {desktopIcons.map((icon) => (
          <DesktopIcon key={icon.id} iconData={icon} />
        ))}
      </div>

      {/* Watermark only in Win98 & Win11 */}
      {(activeOS === 'win98' || activeOS === 'win11') && (
        <div className="absolute bottom-14 right-3 sm:right-6 text-right pointer-events-none opacity-40 text-white select-none font-sans leading-snug">
          <div className="text-xs sm:text-sm font-normal tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            {activeOS === 'win11' ? 'Windows 11 Pro' : (language === 'es' ? 'Activar Windows' : 'Activate Windows')}
          </div>
          <div className="text-[10px] sm:text-xs text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            {activeOS === 'win11'
              ? 'Dennis Fuentes Portfolio Edition'
              : (language === 'es' ? 'Ve a Configuración para activar Windows.' : 'Go to Settings to activate Windows.')}
          </div>
        </div>
      )}

      {/* Windows Layer */}
      <WindowManager />

      {/* OS-Specific Shell / Taskbar / Dock */}
      {activeOS === 'win11' && <Win11Shell />}
      {activeOS === 'macos' && <MacOSShell />}
      {activeOS === 'ubuntu' && <UbuntuShell />}
      {activeOS === 'win98' && (
        <>
          <StartMenu />
          <Taskbar />
        </>
      )}

      {/* Global OS Switcher Modal */}
      <OSSwitcherModal />
    </div>
  );
};

export default Desktop;

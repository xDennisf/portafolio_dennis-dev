import React from 'react';
import type { DesktopIconData } from '../../types/os';
import { useOS } from '../../context/OSContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../ui/Win98Icon';
import { MacOSIcon } from '../ui/MacOSIcon';
import { Win11Icon } from '../ui/Win11Icon';

interface DesktopIconProps {
  iconData: DesktopIconData;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ iconData }) => {
  const { openWindow, switchToLanding } = useOS();
  const { activeOS, openOSSwitcher } = useOSTheme();

  const handleAction = () => {
    soundEngine.playClick();
    if (iconData.action === 'open_landing') {
      switchToLanding();
    } else if (iconData.action === 'open_os_switcher') {
      openOSSwitcher();
    } else if (iconData.windowId) {
      openWindow(iconData.windowId);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleAction();
  };

  // Render modern macOS-style icons
  const renderMacOSIcon = () => {
    switch (iconData.id) {
      case 'icon-landing':
        return <MacOSIcon name="finder" size={48} />;
      case 'icon-about':
        return <MacOSIcon name="notes" size={48} />;
      case 'icon-projects':
        return <MacOSIcon name="safari" size={48} />;
      case 'icon-paint':
        return <MacOSIcon name="paint" size={48} />;
      case 'icon-contact':
        return <MacOSIcon name="messages" size={48} />;
      case 'icon-switcher':
        return <MacOSIcon name="settings" size={48} />;
      default:
        return <MacOSIcon name="finder" size={48} />;
    }
  };

  // Render modern Windows 11 Fluency icons
  const renderWin11Icon = () => {
    switch (iconData.id) {
      case 'icon-landing':
        return <Win11Icon name="explorer" size={46} />;
      case 'icon-about':
        return <Win11Icon name="notepad" size={46} />;
      case 'icon-projects':
        return <Win11Icon name="edge" size={46} />;
      case 'icon-paint':
        return <Win11Icon name="paint" size={46} />;
      case 'icon-contact':
        return <Win11Icon name="mail" size={46} />;
      case 'icon-switcher':
        return <Win11Icon name="settings" size={46} />;
      default:
        return <Win11Icon name="explorer" size={46} />;
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`w-[88px] sm:w-24 flex flex-col items-center justify-start p-1.5 cursor-pointer select-none group transition-all touch-manipulation ${
        activeOS === 'macos'
          ? 'hover:bg-white/20 active:scale-95 rounded-xl'
          : activeOS === 'win11'
          ? 'hover:bg-white/15 active:scale-95 rounded-xl'
          : 'hover:bg-white/15 active:scale-95 rounded'
      }`}
    >
      <div className="mb-1.5 flex items-center justify-center filter drop-shadow group-hover:scale-105 transition-transform">
        {activeOS === 'macos' ? (
          renderMacOSIcon()
        ) : activeOS === 'win11' ? (
          renderWin11Icon()
        ) : (
          <Win98Icon name={iconData.iconName} size={36} />
        )}
      </div>
      <span
        className={`text-[11px] sm:text-xs text-center whitespace-pre-line leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
          activeOS === 'macos'
            ? 'font-medium tracking-tight px-1.5 py-0.5 rounded-lg transition-colors group-hover:bg-white/20 group-active:bg-blue-500/70'
            : activeOS === 'win11'
            ? 'font-sans font-medium px-1.5 py-0.5 rounded-lg transition-colors group-hover:bg-white/20'
            : 'font-sans font-semibold group-hover:text-yellow-200'
        }`}
      >
        {iconData.title}
      </span>
    </div>
  );
};

export default DesktopIcon;

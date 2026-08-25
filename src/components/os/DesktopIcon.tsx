import React from 'react';
import type { DesktopIconData } from '../../types/os';
import { useOS } from '../../context/OSContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../ui/Win98Icon';

interface DesktopIconProps {
  iconData: DesktopIconData;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ iconData }) => {
  const { openWindow, switchToLanding } = useOS();

  const handleAction = () => {
    soundEngine.playClick();
    if (iconData.action === 'open_landing') {
      switchToLanding();
    } else if (iconData.windowId) {
      openWindow(iconData.windowId);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleAction();
  };

  return (
    <div
      onClick={handleClick}
      className="w-[88px] sm:w-24 flex flex-col items-center justify-start p-1.5 rounded cursor-pointer select-none group transition-all hover:bg-white/15 active:scale-95 touch-manipulation"
    >
      <div className="mb-1 flex items-center justify-center filter drop-shadow group-hover:scale-105 transition-transform">
        <Win98Icon name={iconData.iconName} size={36} />
      </div>
      <span className="text-[11px] sm:text-xs text-center font-sans tracking-tight px-1 rounded whitespace-pre-line leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] font-semibold group-hover:text-yellow-200">
        {iconData.title}
      </span>
    </div>
  );
};

export default DesktopIcon;

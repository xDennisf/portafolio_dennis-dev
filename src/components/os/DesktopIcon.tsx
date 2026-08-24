import React, { useState } from 'react';
import type { DesktopIconData } from '../../types/os';
import { useOS } from '../../context/OSContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../ui/Win98Icon';

interface DesktopIconProps {
  iconData: DesktopIconData;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ iconData }) => {
  const { openWindow, switchToLanding, isMobile } = useOS();
  const [isSelected, setIsSelected] = useState(false);

  const handleAction = () => {
    if (iconData.action === 'open_landing') {
      switchToLanding();
    } else if (iconData.windowId) {
      openWindow(iconData.windowId);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playClick();
    setIsSelected(true);

    if (isMobile) {
      handleAction();
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleAction();
  };

  return (
    <div
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      className={`w-24 flex flex-col items-center justify-start p-1.5 rounded cursor-pointer select-none group transition-none ${
        isSelected
          ? 'bg-[#000080]/30 outline-1 outline-dotted outline-yellow-300'
          : 'hover:bg-white/10'
      }`}
    >
      <div className="mb-1 flex items-center justify-center filter drop-shadow">
        <Win98Icon name={iconData.iconName} size={36} />
      </div>
      <span
        className={`text-xs text-center font-sans tracking-tight px-1 rounded whitespace-pre-line leading-tight ${
          isSelected
            ? 'bg-[#000080] text-white'
            : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] font-medium'
        }`}
      >
        {iconData.title}
      </span>
    </div>
  );
};

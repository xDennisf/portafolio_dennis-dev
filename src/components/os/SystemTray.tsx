import React from 'react';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { useClock } from '../../hooks/useClock';
import { Win98Icon } from '../ui/Win98Icon';

export const SystemTray: React.FC = () => {
  const { isMuted, toggleMute } = useOS();
  const { language, toggleLanguage, t } = useLanguage();
  const { time, dateTooltip } = useClock();

  return (
    <div
      className="flex items-center gap-1.5 px-1.5 py-0.5 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-[#c0c0c0] text-xs font-mono select-none"
      title={dateTooltip}
    >
      {/* Windows 98 Language Layout Button (ES / EN) */}
      <button
        onClick={toggleLanguage}
        className="px-1 py-0.2 bg-[#dfdfdf] hover:bg-white active:bg-[#a0a0a0] border border-t-white border-l-white border-b-[#808080] border-r-[#808080] text-[10px] font-bold text-black cursor-pointer uppercase flex items-center gap-0.5"
        title={t.os.systemTray.langTooltip}
      >
        <span>🌐</span>
        <span>{language.toUpperCase()}</span>
      </button>

      {/* Audio Mute/Unmute toggle */}
      <button
        onClick={toggleMute}
        className="cursor-pointer hover:scale-105 px-0.5 flex items-center justify-center"
        title={isMuted ? t.common.soundMuted : t.common.soundActive}
      >
        <Win98Icon name={isMuted ? 'mute' : 'speaker'} size={15} />
      </button>

      {/* Real-time Clock */}
      <span className="text-black font-semibold text-[11px] whitespace-nowrap pl-0.5">
        {time || t.os.systemTray.clockFallback}
      </span>
    </div>
  );
};

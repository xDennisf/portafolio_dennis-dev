import React, { useState } from 'react';
import { soundEngine } from '../../hooks/useSoundEffects';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';

export const ClippyWidget: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const { openWindow } = useOS();
  const { t } = useLanguage();

  const messages = t.clippy.osMessages;

  const handleNextMessage = () => {
    soundEngine.playDing();
    setMsgIndex((prev) => (prev + 1) % messages.length);
  };

  const currentMsg = messages[msgIndex % messages.length];

  return (
    <div className="flex flex-col items-center justify-center p-2 text-center select-none bg-[#c0c0c0] h-full">
      {/* Clippy Cartoon Graphic */}
      <div
        onClick={handleNextMessage}
        className="cursor-pointer text-4xl mb-1 hover:scale-110 transition-transform"
        title={t.clippy.clickMe}
      >
        📎
      </div>

      {/* Retro Speech Bubble */}
      <div
        onClick={handleNextMessage}
        className="p-2 bg-[#ffffcc] text-black border border-[#808080] rounded text-xs shadow-sm cursor-pointer relative mb-2 select-text"
      >
        <p className="font-sans text-[11px] leading-tight">
          "{currentMsg}"
        </p>
      </div>

      <div className="flex gap-1 text-[10px]">
        <button
          onClick={handleNextMessage}
          className="px-2 py-0.5 border border-t-white border-l-white border-b-black border-r-black bg-[#dfdfdf] active:bg-[#c0c0c0]"
        >
          {t.clippy.nextTip}
        </button>
        <button
          onClick={() => openWindow('contact')}
          className="px-2 py-0.5 border border-t-white border-l-white border-b-black border-r-black bg-[#dfdfdf] active:bg-[#c0c0c0] font-bold"
        >
          {t.clippy.contactBtn}
        </button>
      </div>
    </div>
  );
};

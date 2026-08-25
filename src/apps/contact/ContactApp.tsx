import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../../components/ui/Win98Icon';
import { useLanguage } from '../../context/LanguageContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { MacOSContactView } from './MacOSContactView';

export const ContactApp: React.FC = () => {
  const { t } = useLanguage();
  const { activeOS } = useOSTheme();
  const [copied, setCopied] = useState(false);

  if (activeOS === 'macos') {
    return <MacOSContactView />;
  }
  const email = 'dennisaroldo1@gmail.com';
  const website = 'dennisfuentes.dev';

  const handleCopyEmail = () => {
    soundEngine.playDing();
    navigator.clipboard.writeText(email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleContactAction = () => {
    soundEngine.playDing();
    const encodedSubject = encodeURIComponent(t.contactApp.emailSubject);
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodedSubject}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col h-full text-xs font-sans select-none justify-between p-1 bg-[#c0c0c0] dark:bg-[#1e293b]">
      <div className="flex gap-3 items-start p-2">
        {/* Retro Dial-up / Network Computer Icon */}
        <div className="p-1 border border-[#808080] bg-white dark:bg-[#0f172a] flex items-center justify-center">
          <Win98Icon name="address_book" size={36} />
        </div>

        {/* Contact Details */}
        <div className="space-y-1 text-black dark:text-gray-100 select-text">
          <div className="font-bold text-xs">{website}</div>
          <div className="text-[#000080] dark:text-[#38bdf8] font-mono">{email}</div>
          <div className="text-gray-600 dark:text-gray-400 text-[11px]">
            {t.contactApp.languagesSpoken}
          </div>
        </div>
      </div>

      {copied && (
        <div className="mx-2 p-1 bg-[#ffffe0] dark:bg-[#1e1b4b] border border-[#808080] text-[11px] text-center text-green-800 dark:text-green-300 font-bold">
          {t.contactApp.copiedAlert}
        </div>
      )}

      {/* Buttons matching the retro Cancel / Contact dialog buttons */}
      <div className="flex justify-end gap-2 p-1 border-t border-[#808080] mt-2">
        <button
          onClick={handleCopyEmail}
          className="px-3 py-1 text-xs border border-t-white border-l-white border-b-black border-r-black bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white active:border-t-black active:border-l-black active:border-b-white active:border-r-white cursor-pointer"
        >
          {t.contactApp.copyButton}
        </button>
        <button
          onClick={handleContactAction}
          className="px-3 py-1 text-xs font-bold border border-t-white border-l-white border-b-black border-r-black bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white active:border-t-black active:border-l-black active:border-b-white active:border-r-white cursor-pointer"
        >
          {t.contactApp.sendButton}
        </button>
      </div>
    </div>
  );
};

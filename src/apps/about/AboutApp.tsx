import React, { useState } from 'react';
import { SKILLS_DATA } from './skillsData';
import { RetroProgressBar } from '../../components/ui/RetroProgressBar';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../../components/ui/Win98Icon';
import { useLanguage } from '../../context/LanguageContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { MacOSAboutView } from './MacOSAboutView';

export const AboutApp: React.FC = () => {
  const { t } = useLanguage();
  const { activeOS } = useOSTheme();
  const [selectedTraitIndex, setSelectedTraitIndex] = useState<number>(0);
  const [url, setUrl] = useState<string>('https://dennisfuentes.dev/about');

  if (activeOS === 'macos') {
    return <MacOSAboutView />;
  }

  const traits = t.aboutApp.traits;

  return (
    <div className="flex flex-col h-full text-xs font-sans select-none">
      {/* Trait Menu Bar */}
      <div className="flex items-center gap-3 px-1 py-0.5 border-b border-[#808080] bg-[#c0c0c0] dark:bg-[#1e293b] text-black dark:text-gray-200 overflow-x-auto text-[11px]">
        {traits.map((trait, idx) => (
          <button
            key={idx}
            onClick={() => {
              soundEngine.playClick();
              setSelectedTraitIndex(idx);
            }}
            className={`hover:bg-[#000080] hover:text-white px-1 py-0.2 rounded-none cursor-pointer transition-none ${
              selectedTraitIndex === idx ? 'font-bold underline' : ''
            }`}
          >
            {trait}
          </button>
        ))}
      </div>

      {/* Retro Navigation Toolbar */}
      <div className="flex items-center gap-1 p-1 bg-[#c0c0c0] dark:bg-[#1e293b] border-b border-[#808080]">
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] flex items-center justify-center"
            title={t.aboutApp.toolbar.folder}
          >
            <Win98Icon name="folder" size={16} />
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px] font-bold px-1.5"
            title={t.aboutApp.toolbar.home}
          >
            🏠
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px] font-bold px-1.5"
            title={t.aboutApp.toolbar.back}
          >
            ◀
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px] font-bold px-1.5"
            title={t.aboutApp.toolbar.forward}
          >
            ▶
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px] font-bold px-1.5"
            title={t.aboutApp.toolbar.refresh}
          >
            🔄
          </button>
        </div>

        {/* Windows Flag Logo */}
        <div className="ml-auto px-1 py-0.5 border border-inset border-[#808080] bg-[#c0c0c0] dark:bg-[#1e293b] flex items-center justify-center">
          <Win98Icon name="logo" size={20} />
        </div>
      </div>

      {/* Address Bar */}
      <div className="flex items-center gap-2 px-1 py-1 bg-[#c0c0c0] dark:bg-[#1e293b] border-b border-[#808080]">
        <span className="text-[11px] font-sans text-black dark:text-gray-200">{t.common.address}</span>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 px-1.5 py-0.5 text-xs bg-white text-black dark:bg-[#0f172a] dark:text-gray-100 border border-[#808080] shadow-[inset_1px_1px_0px_#000]"
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 p-3 bg-white text-black dark:bg-[#0f172a] dark:text-gray-100 overflow-y-auto border-2 border-[#808080] m-1 shadow-[inset_1px_1px_0px_#000]">
        <div className="mb-3 pb-2 border-b border-dashed border-gray-300 dark:border-gray-700">
          <div className="font-bold text-sm text-[#000080] dark:text-[#38bdf8] mb-1">
            {t.aboutApp.formationTitle}
          </div>
          <div className="text-xs text-gray-800 dark:text-gray-300 space-y-0.5">
            {t.aboutApp.formationItems.map((item, i) => (
              <p key={i}>{item}</p>
            ))}
            <p className="text-gray-600 dark:text-gray-400 italic mt-1">
              {t.aboutApp.quote}
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-2">
          <div className="font-bold text-xs text-[#000080] dark:text-[#38bdf8] mb-2 uppercase tracking-wide">
            {t.aboutApp.skillsTitle}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2.5">
            {SKILLS_DATA.map((skill) => (
              <RetroProgressBar
                key={skill.name}
                label={skill.name}
                value={skill.level}
                maxSegments={14}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-2 py-0.5 bg-[#c0c0c0] dark:bg-[#1e293b] border-t border-[#808080] text-[10px] text-gray-700 dark:text-gray-300">
        <span>{t.aboutApp.status}</span>
        <span className="border-l border-[#808080] pl-2">{t.aboutApp.internetZone}</span>
      </div>
    </div>
  );
};

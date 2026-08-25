import React, { useState } from 'react';
import type { ExperienceItem } from '../../i18n/translations';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../../components/ui/Win98Icon';
import { useLanguage } from '../../context/LanguageContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { MacOSProjectsView } from './MacOSProjectsView';

export const ProjectsApp: React.FC = () => {
  const { t } = useLanguage();
  const { activeOS } = useOSTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [url, setUrl] = useState<string>('https://dennisfuentes.dev/projects');

  if (activeOS === 'macos') {
    return <MacOSProjectsView />;
  }

  const categories = [
    { key: 'all', label: t.projectsApp.categories.all },
    { key: 'Web', label: t.projectsApp.categories.web },
    { key: 'Design', label: t.projectsApp.categories.design },
    { key: 'Fullstack', label: t.projectsApp.categories.fullstack },
  ];

  const experiences = t.landing.experience.experiences;

  const filteredItems = experiences.filter((item) =>
    selectedCategory === 'all' ? true : item.category === selectedCategory
  );

  return (
    <div className="flex flex-col h-full text-xs font-sans select-none">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 px-1 py-0.5 border-b border-[#808080] bg-[#c0c0c0] dark:bg-[#1e293b] text-black dark:text-gray-200 text-[11px]">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => {
              soundEngine.playClick();
              setSelectedCategory(cat.key);
            }}
            className={`hover:bg-[#000080] hover:text-white px-2 py-0.2 cursor-pointer transition-none ${
              selectedCategory === cat.key ? 'font-bold underline' : ''
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Retro Navigation Toolbar */}
      <div className="flex items-center gap-1 p-1 bg-[#c0c0c0] dark:bg-[#1e293b] border-b border-[#808080]">
        <div className="flex items-center gap-1">
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] flex items-center justify-center"
            title={t.projectsApp.toolbar.folder}
          >
            <Win98Icon name="folder" size={16} />
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="px-1.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px]"
            title={t.projectsApp.toolbar.home}
          >
            🏠
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="px-1.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px]"
            title={t.projectsApp.toolbar.back}
          >
            ◀
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="px-1.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px]"
            title={t.projectsApp.toolbar.forward}
          >
            ▶
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="px-1.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-[11px]"
            title={t.projectsApp.toolbar.copy}
          >
            📋
          </button>
        </div>
      </div>

      {/* Address Bar */}
      <div className="flex items-center gap-2 px-1 py-1 bg-[#c0c0c0] dark:bg-[#1e293b] border-b border-[#808080]">
        <span className="text-[11px] text-black dark:text-gray-200">{t.common.address}</span>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 px-1.5 py-0.5 text-xs bg-white text-black dark:bg-[#0f172a] dark:text-gray-100 border border-[#808080] shadow-[inset_1px_1px_0px_#000]"
        />
      </div>

      {/* Items List */}
      <div className="flex-1 p-3 bg-white text-black dark:bg-[#0f172a] dark:text-gray-100 overflow-y-auto border-2 border-[#808080] m-1 shadow-[inset_1px_1px_0px_#000] select-text">
        <div className="space-y-4">
          {filteredItems.map((item: ExperienceItem) => (
            <div key={item.id} className="pb-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
              <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
                <h3 className="font-bold text-sm text-[#000080] dark:text-[#38bdf8]">{item.title}</h3>
                <span className="text-[11px] font-mono text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-[#1e293b] px-1.5 py-0.5 border border-gray-300 dark:border-gray-700">
                  {item.period}
                </span>
              </div>
              <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                🏢 {item.company}
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-800 dark:text-gray-300 mb-2">
                {item.description.map((desc, idx) => (
                  <li key={idx}>{desc}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] bg-[#dfdfdf] dark:bg-[#1e293b] text-black dark:text-gray-200 px-1.5 py-0.5 border border-[#808080]"
                  >
                    #{tag}
                  </span>
                ))}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="ml-auto text-xs text-[#000080] dark:text-[#38bdf8] underline font-bold hover:text-blue-700 dark:hover:text-blue-400"
                  >
                    {t.projectsApp.viewProject}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-2 py-0.5 bg-[#c0c0c0] dark:bg-[#1e293b] border-t border-[#808080] text-[10px] text-gray-700 dark:text-gray-300">
        <span>{t.projectsApp.itemsCount(filteredItems.length)}</span>
        <span>{t.projectsApp.mode}</span>
      </div>
    </div>
  );
};

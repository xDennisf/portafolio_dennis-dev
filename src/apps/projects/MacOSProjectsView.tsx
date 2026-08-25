import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import {
  Compass,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Share2,
} from 'lucide-react';

export const MacOSProjectsView: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const isEs = language === 'es';
  const projects = t.projectsList;

  const categories = [
    { id: 'all', name: isEs ? 'Todos los Proyectos' : 'All Projects' },
    { id: 'Web', name: isEs ? 'Aplicaciones Web' : 'Web Apps' },
    { id: 'Fullstack', name: isEs ? 'FullStack' : 'FullStack' },
    { id: 'Design', name: isEs ? 'Diseño UI' : 'Design UI' },
  ];

  const filteredProjects = projects.filter((p) =>
    selectedCategory === 'all' ? true : p.category === selectedCategory
  );

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1e1e1e] text-slate-800 dark:text-slate-100 rounded-b-xl overflow-hidden font-sans text-xs select-text">
      {/* Top Safari Navigation & Address Bar */}
      <div className="bg-[#f5f5f7] dark:bg-[#282828] border-b border-black/10 dark:border-white/10 px-3 py-2 flex items-center justify-between gap-3 select-none">
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1.5 text-gray-500">
          <button className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer disabled:opacity-40">
            <ArrowLeft size={14} />
          </button>
          <button className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer disabled:opacity-40">
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => soundEngine.playClick()}
            className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <RotateCw size={13} />
          </button>
        </div>

        {/* Safari Smart Search Bar */}
        <div className="flex-1 max-w-lg mx-auto flex items-center justify-center gap-1.5 py-1 px-4 rounded-lg bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200">
          <Compass size={13} className="text-blue-500" />
          <span className="font-mono text-[11px] font-medium truncate">
            https://dennisfuentes.dev/projects/{selectedCategory.toLowerCase()}
          </span>
        </div>

        {/* Share Button */}
        <button
          onClick={() => {
            soundEngine.playDing();
            if (navigator.share) {
              navigator.share({ title: 'Dennis Fuentes Projects', url: window.location.href });
            }
          }}
          className="p-1 text-gray-500 hover:text-blue-500 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          title="Share"
        >
          <Share2 size={14} />
        </button>
      </div>

      {/* Category Tabs Pill */}
      <div className="px-4 py-2 bg-slate-50/70 dark:bg-[#222] border-b border-black/5 dark:border-white/5 flex items-center gap-1.5 overflow-x-auto select-none">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                soundEngine.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-black/20 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="p-4 rounded-2xl bg-slate-50/80 dark:bg-[#252526] border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer hover:border-blue-500/40"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
                    📁
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs mb-3">
                {project.subtitle}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1e1e1e] border border-black/5 dark:border-white/5 text-[10px] font-mono text-slate-700 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/5 dark:border-white/5">
              <span className="text-[10px] font-mono text-gray-400">
                {project.size}
              </span>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playClick();
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors no-underline shadow-sm"
                >
                  <ExternalLink size={13} />
                  <span>{isEs ? 'Ver Proyecto' : 'Open Project'}</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MacOSProjectsView;

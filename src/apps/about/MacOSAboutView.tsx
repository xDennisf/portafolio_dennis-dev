import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SKILLS_DATA } from './skillsData';
import { soundEngine } from '../../hooks/useSoundEffects';
import {
  User,
  Code2,
  Briefcase,
  GraduationCap,
} from 'lucide-react';

export const MacOSAboutView: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'profile' | 'skills' | 'experience' | 'education'>('profile');

  const isEs = language === 'es';

  return (
    <div className="flex flex-col sm:flex-row h-full min-h-[350px] bg-white dark:bg-[#1e1e1e] text-slate-800 dark:text-slate-100 rounded-b-xl overflow-hidden font-sans text-xs select-text">
      {/* macOS Notes Sidebar: Horizontal on mobile, vertical on sm+ */}
      <div className="w-full sm:w-48 bg-[#f5f5f7] dark:bg-[#252526] border-b sm:border-b-0 sm:border-r border-black/10 dark:border-white/10 p-2 flex flex-row sm:flex-col gap-1.5 shrink-0 select-none overflow-x-auto">
        <div className="hidden sm:block text-[10px] font-bold text-gray-400 uppercase px-2 py-1 tracking-wider">
          {isEs ? 'NOTAS & PERFIL' : 'NOTES & PROFILE'}
        </div>

        {[
          { id: 'profile', label: isEs ? 'Dennis Fuentes' : 'Dennis Fuentes', icon: User, tag: 'Bio' },
          { id: 'skills', label: isEs ? 'Habilidades' : 'Tech Stack', icon: Code2, tag: 'Stack' },
          { id: 'experience', label: isEs ? 'Experiencia' : 'Experience', icon: Briefcase, tag: 'Jobs' },
          { id: 'education', label: isEs ? 'Educación' : 'Education', icon: GraduationCap, tag: 'Edu' },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(item.id as typeof activeTab);
              }}
              className={`flex items-center justify-between px-3 py-1.5 rounded-lg font-medium cursor-pointer transition-colors shrink-0 text-left ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm font-semibold'
                  : 'hover:bg-black/5 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Icon size={14} />
                <span className="truncate">{item.label}</span>
              </div>
              <span
                className={`hidden sm:inline-block text-[9px] px-1 rounded ${
                  isActive ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10 text-gray-500'
                }`}
              >
                {item.tag}
              </span>
            </button>
          );
        })}

        <div className="hidden sm:block mt-auto pt-2 border-t border-black/5 dark:border-white/10 px-2 text-[10px] text-gray-400">
          macOS Sequoia Notes
        </div>
      </div>

      {/* Right Canvas Content */}
      <div className="flex-1 p-5 overflow-y-auto bg-white dark:bg-[#1e1e1e]">
        {activeTab === 'profile' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-start gap-4 pb-4 border-b border-black/10 dark:border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xl shadow-lg shrink-0">
                DF
              </div>
              <div>
                <h1 className="text-xl font-bold text-black dark:text-white">Dennis Fuentes</h1>
                <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs mt-0.5">
                  Desarrollador Junior / FullStack
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-bold border border-green-500/20 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    {isEs ? 'Disponible para trabajar' : 'Available for hire'}
                  </span>
                  <span className="text-[10px] text-gray-400">Guatemala • Remote</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold mb-1.5 text-black dark:text-white">
                {isEs ? 'Acerca de mí' : 'About Me'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5">
                <div className="text-[10px] text-gray-400">{isEs ? 'Especialidad' : 'Focus'}</div>
                <div className="font-bold text-xs mt-0.5">Frontend & FullStack</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5">
                <div className="text-[10px] text-gray-400">{isEs ? 'Stack Principal' : 'Main Stack'}</div>
                <div className="font-bold text-xs mt-0.5">React • TS • Tailwind</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 col-span-2 sm:col-span-1">
                <div className="text-[10px] text-gray-400">{isEs ? 'Nivel' : 'Level'}</div>
                <div className="font-bold text-xs mt-0.5">Desarrollador Junior</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="text-base font-bold text-black dark:text-white mb-2">
              {isEs ? 'Habilidades & Tecnologías' : 'Skills & Technologies'}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2.5">
              {SKILLS_DATA.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 flex items-center justify-between gap-2 min-w-0"
                >
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">
                    {skill.name}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-16 sm:w-20 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono w-7 text-right">
                      {skill.level}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-3 animate-fadeIn">
            <h2 className="text-base font-bold text-black dark:text-white mb-2">
              {isEs ? 'Experiencia Laboral' : 'Work Experience'}
            </h2>
            {t.experienceList.map((exp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-black dark:text-white">
                    {exp.title}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                    {exp.period}
                  </span>
                </div>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                  {exp.company}
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-3 animate-fadeIn">
            <h2 className="text-base font-bold text-black dark:text-white mb-2">
              {isEs ? 'Educación & Formación' : 'Education & Learning'}
            </h2>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 space-y-1.5">
              <h3 className="font-bold text-sm text-black dark:text-white">
                Ingeniería en Sistemas / Desarrollo de Software
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                Formación continua en arquitectura web, desarrollo frontend/fullstack y proyectos modernos.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MacOSAboutView;

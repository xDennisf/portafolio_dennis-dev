import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { OSSwitcherModal } from '../os/OSSwitcherModal';
import { MacOSControlCenter } from '../os/shell/MacOSControlCenter';
import { MacOSLaunchpad } from '../os/shell/MacOSLaunchpad';
import {
  Compass,
  MessageSquare,
  Sparkles,
  Monitor,
  ExternalLink,
  Sliders,
  Moon,
  Sun,
  Copy,
  Check,
  ArrowRight,
  Code2,
  Layers,
  Search,
} from 'lucide-react';

export const MacOSLandingPage: React.FC = () => {
  const { switchToOS } = useOS();
  const { t, language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { openOSSwitcher } = useOSTheme();

  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isEs = language === 'es';
  const email = 'dennisaroldo1@gmail.com';
  const projects = t.projectsList;

  const categories = [
    { id: 'all', name: isEs ? 'Todos' : 'All' },
    { id: 'Web', name: isEs ? 'Web Apps' : 'Web Apps' },
    { id: 'Fullstack', name: isEs ? 'FullStack' : 'FullStack' },
    { id: 'Design', name: isEs ? 'Diseño UI' : 'Design UI' },
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCat = selectedCategory === 'all' ? true : p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleCopyEmail = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div
      className={`min-h-screen w-full font-sans select-none overflow-x-hidden transition-colors duration-300 pb-16 pt-4 sm:pt-6 ${
        isDark
          ? 'bg-gradient-to-tr from-[#0d1117] via-[#161b22] to-[#090d16] text-slate-100'
          : 'bg-gradient-to-tr from-[#eff6ff] via-[#e0e7ff] to-[#fae8ff] text-slate-900'
      }`}
    >
      <OSSwitcherModal />

      {/* Control Center Dropdown */}
      <MacOSControlCenter
        isOpen={controlCenterOpen}
        onClose={() => setControlCenterOpen(false)}
      />

      {/* Full-Screen Launchpad */}
      <MacOSLaunchpad
        isOpen={launchpadOpen}
        onClose={() => setLaunchpadOpen(false)}
      />

      {/* ================= MAIN CONTAINER (MAX-W-[1340PX]) ================= */}
      <div className="w-full max-w-[1340px] mx-auto px-2.5 sm:px-6 lg:px-8 space-y-6">

        {/* ================= 1. MACOS HEADER / TOP WINDOW CARD ================= */}
        <div className="rounded-2xl sm:rounded-3xl bg-white/80 dark:bg-[#1e1e1e]/85 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 select-none">
          {/* Left: Traffic Lights + Apple Logo + Navigation */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] inline-block border border-[#e0443e]" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] inline-block border border-[#dea123]" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] inline-block border border-[#1aab29]" />
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 border-l border-black/10 dark:border-white/10 pl-2 sm:pl-3 min-w-0">
              <span className="font-bold text-xs sm:text-sm shrink-0"></span>
              <span className="font-bold text-xs text-slate-900 dark:text-white truncate">Dennis Fuentes</span>
            </div>

            <nav className="hidden md:flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300 font-medium">
              <a href="#projects" className="hover:text-blue-500 transition-colors no-underline text-inherit">
                {isEs ? 'Proyectos' : 'Projects'}
              </a>
              <a href="#skills" className="hover:text-blue-500 transition-colors no-underline text-inherit">
                {isEs ? 'Habilidades' : 'Skills'}
              </a>
              <a href="#experience" className="hover:text-blue-500 transition-colors no-underline text-inherit">
                {isEs ? 'Experiencia' : 'Experience'}
              </a>
              <a href="#contact" className="hover:text-blue-500 transition-colors no-underline text-inherit">
                {isEs ? 'Contacto' : 'Contact'}
              </a>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Switch to Desktop OS Mode Button */}
            <button
              onClick={() => {
                soundEngine.playStartupForOS('macos');
                switchToOS();
              }}
              className="px-2.5 sm:px-3 py-1 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] sm:text-[11px] flex items-center gap-1 sm:gap-1.5 shadow-sm cursor-pointer transition-all active:scale-95 shrink-0"
              title="Abrir Escritorio macOS Interactivo"
            >
              <Monitor size={11} className="sm:w-3 sm:h-3" />
              <span className="hidden sm:inline">[ DESKTOP OS MODE ]</span>
              <span className="sm:hidden">OS</span>
            </button>

            {/* Switch OS Quick Modal Trigger */}
            <button
              onClick={openOSSwitcher}
              className="px-1.5 sm:px-2 py-1 rounded-full bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 font-bold text-[10px] sm:text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
              title="Cambiar Sistema Operativo"
            >
              <Sparkles size={11} />
              <span className="hidden sm:inline">macOS</span>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(isEs ? 'en' : 'es')}
              className="px-1.5 sm:px-2 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 font-bold text-[10px] sm:text-[11px] cursor-pointer shrink-0"
            >
              {language.toUpperCase()}
            </button>

            {/* Dark Mode */}
            <button
              onClick={toggleTheme}
              className="p-1 sm:p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
              title={isDark ? 'Modo Claro' : 'Modo Oscuro'}
            >
              {isDark ? <Sun size={12} className="sm:w-3.5 sm:h-3.5" /> : <Moon size={12} className="sm:w-3.5 sm:h-3.5" />}
            </button>

            {/* Control Center Trigger */}
            <button
              onClick={() => {
                soundEngine.playClick();
                setControlCenterOpen((prev) => !prev);
              }}
              className="p-1 sm:p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
              title="Centro de Control"
            >
              <Sliders size={12} className="sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        </div>

        {/* TOP HERO BENTO GRID (2 COLUMNS: Hero Card + Profile Widget) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4">

          {/* Left Hero macOS Window (2 Columns) */}
          <div className="lg:col-span-2 rounded-2xl sm:rounded-3xl bg-white/80 dark:bg-[#1e1e1e]/85 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-between">
            {/* macOS Window Titlebar */}
            <div className="h-9 sm:h-10 px-3 sm:px-4 flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-slate-100/70 dark:bg-black/30 select-none">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#ff5f56] inline-block border border-[#e0443e]" />
                <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#ffbd2e] inline-block border border-[#dea123]" />
                <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#27c93f] inline-block border border-[#1aab29]" />
              </div>
              <div className="text-[10px] sm:text-xs font-mono text-gray-500 dark:text-gray-400 font-medium truncate max-w-[200px] sm:max-w-none">
                ~/dennis-fuentes/developer-profile.zsh
              </div>
              <div className="w-8 sm:w-12" />
            </div>

            {/* Hero Main Content */}
            <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold text-[11px] sm:text-xs border border-blue-500/20">
                <Sparkles size={12} />
                <span>{isEs ? 'HOLA, SOY DENNIS FUENTES' : 'HEY, I AM DENNIS FUENTES'}</span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase leading-tight break-words">
                  FULLSTACK DEVELOPER
                </h1>
                <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm mt-1">
                  Desarrollador Junior / FullStack
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-2 sm:mt-3 max-w-2xl leading-relaxed">
                  {t.bio}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <a
                  href="#projects"
                  onClick={() => soundEngine.playClick()}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all active:scale-95 no-underline"
                >
                  <span>{t.viewWork}</span>
                  <ArrowRight size={14} />
                </a>

                <a
                  href="mailto:dennisaroldo1@gmail.com?subject=Propuesta%20de%20Trabajo%20-%20Dennis%20Fuentes"
                  onClick={() => soundEngine.playDing()}
                  className="px-5 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 no-underline text-inherit border border-black/10 dark:border-white/10"
                >
                  <MessageSquare size={14} />
                  <span>{isEs ? 'Contactar' : 'Get in Touch'}</span>
                </a>
              </div>

              {/* Social Connect Capsule */}
              <div className="pt-3 sm:pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">
                  CONNECT:
                </span>
                <a
                  href="https://github.com/xDennisf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 text-xs font-semibold flex items-center gap-1.5 transition-colors no-underline text-inherit"
                >
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/dennis-fuentes-442065166/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 text-xs font-semibold flex items-center gap-1.5 transition-colors no-underline text-inherit"
                >
                  <span>LinkedIn</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copiedEmail ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                  <span>{copiedEmail ? (isEs ? 'Copiado!' : 'Copied!') : email}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Profile & Specs Widget Card */}
          <div className="rounded-3xl bg-white/80 dark:bg-[#1e1e1e]/85 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 flex flex-col justify-between space-y-4">
            <div className="text-center space-y-3">
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white font-bold flex items-center justify-center text-3xl shadow-xl border-2 border-white dark:border-slate-800">
                DF
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Dennis Fuentes
                </h2>
                <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold mt-0.5">
                  Desarrollador Junior / FullStack
                </p>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-[11px] font-bold mt-2 border border-green-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span>{isEs ? 'Disponible para contratación' : 'Available for Work'}</span>
                </div>
              </div>
            </div>

            {/* Code Specs Box */}
            <div className="p-4 rounded-2xl bg-black/5 dark:bg-black/30 border border-black/5 dark:border-white/5 font-mono text-[11px] space-y-1.5 text-slate-700 dark:text-slate-300">
              <div className="text-blue-600 dark:text-blue-400 font-bold">&gt; developer.config</div>
              <div>level: <span className="text-emerald-600 dark:text-emerald-400">"Junior FullStack"</span></div>
              <div>focus: <span className="text-amber-600 dark:text-amber-400">"Frontend & Backend"</span></div>
              <div>stack: <span className="text-purple-600 dark:text-purple-400">["React", "TypeScript", "Node"]</span></div>
              <div>status: <span className="text-blue-600 dark:text-blue-400">"Ready to build"</span></div>
            </div>

            {/* Quick OS Launcher Action */}
            <button
              onClick={() => {
                soundEngine.playStartupForOS('macos');
                switchToOS();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:brightness-110 active:scale-95 transition-all"
            >
              <Monitor size={14} />
              <span>{isEs ? 'Abrir Escritorio Completo' : 'Open Desktop Mode'}</span>
            </button>
          </div>
        </div>

        {/* ================= 3. FEATURED PROJECTS SHOWCASE (SAFARI STYLE) ================= */}
        <section id="projects" className="rounded-3xl bg-white/80 dark:bg-[#1e1e1e]/85 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
          {/* Safari Browser Title Bar */}
          <div className="p-4 border-b border-black/10 dark:border-white/10 bg-slate-100/70 dark:bg-black/30 flex flex-col md:flex-row md:items-center justify-between gap-3 select-none">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 mr-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block border border-[#e0443e]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block border border-[#dea123]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block border border-[#1aab29]" />
              </div>
              <Compass className="text-blue-500" size={16} />
              <span className="font-bold text-sm text-slate-900 dark:text-white">
                {isEs ? 'Proyectos Destacados (Safari)' : 'Featured Projects (Safari)'}
              </span>
            </div>

            {/* Smart Search Filter */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEs ? 'Buscar proyectos o tecnologías...' : 'Search projects or tech...'}
                className="w-full pl-9 pr-3 py-1.5 rounded-full bg-white dark:bg-black/30 border border-black/10 dark:border-white/10 text-xs outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Category Tabs Pill */}
          <div className="px-6 py-3 bg-slate-50/50 dark:bg-[#18181b]/50 border-b border-black/5 dark:border-white/5 flex items-center gap-2 overflow-x-auto select-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white dark:bg-black/20 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-2xl bg-slate-50/80 dark:bg-[#252526] border border-black/5 dark:border-white/5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-lg">
                        📁
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <span className="text-[10px] text-gray-400 font-mono">
                          {project.categoryLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-4">
                    {project.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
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
                <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/5">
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
                      <ExternalLink size={12} />
                      <span>{isEs ? 'Ver Proyecto' : 'Open'}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 4. TECH STACK & EXPERIENCE BENTO ================= */}
        <div id="skills" className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Tech Stack Card (Exact Same 18 Skills in 3 Categories) */}
          <div className="lg:col-span-7 rounded-3xl bg-white/80 dark:bg-[#1e1e1e]/85 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="text-blue-500" size={20} />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {isEs ? 'Habilidades & Tecnologías' : 'Tech Stack & Skills'}
                </h2>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold">
                18 Technologies
              </span>
            </div>

            {/* 3 Categories Grid */}
            <div className="space-y-4">
              {/* Category 1: Frontend */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400 border-b border-black/5 dark:border-white/10 pb-1">
                  <span>FRONTEND</span>
                  <span className="text-[10px] text-gray-400 font-mono">UI / SPA</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { name: 'React', tag: 'UI / SPA' },
                    { name: 'TypeScript', tag: 'Type-Safe' },
                    { name: 'JavaScript', tag: 'ES6+ Logic' },
                    { name: 'Tailwind CSS', tag: 'Styling' },
                    { name: 'HTML5 / CSS3', tag: 'Semantic Web' },
                    { name: 'Next.js', tag: 'FullStack SSR' },
                  ].map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 flex flex-col justify-between hover:scale-[1.02] transition-transform"
                    >
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">
                        {skill.name}
                      </span>
                      <span className="text-[9.5px] text-blue-600 dark:text-blue-400 font-mono mt-0.5 truncate">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category 2: Backend & Database */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400 border-b border-black/5 dark:border-white/10 pb-1">
                  <span>BACKEND & DB</span>
                  <span className="text-[10px] text-gray-400 font-mono">SERVER</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { name: 'Node.js', tag: 'Runtime' },
                    { name: 'PostgreSQL', tag: 'Relational DB' },
                    { name: 'Express', tag: 'Server API' },
                    { name: 'REST APIs', tag: 'Architecture' },
                    { name: 'SQL', tag: 'Database Query' },
                    { name: 'Authentication', tag: 'JWT & Security' },
                  ].map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 flex flex-col justify-between hover:scale-[1.02] transition-transform"
                    >
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">
                        {skill.name}
                      </span>
                      <span className="text-[9.5px] text-indigo-600 dark:text-indigo-400 font-mono mt-0.5 truncate">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category 3: Tools & Design */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-purple-600 dark:text-purple-400 border-b border-black/5 dark:border-white/10 pb-1">
                  <span>DEV TOOLS</span>
                  <span className="text-[10px] text-gray-400 font-mono">WORKFLOW</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { name: 'Git & GitHub', tag: 'Version Control' },
                    { name: 'Figma (UI/UX)', tag: 'Interface Design' },
                    { name: 'Vite / Tooling', tag: 'Build System' },
                    { name: 'VS Code', tag: 'Editor & IDE' },
                    { name: 'Docker / CI', tag: 'DevOps' },
                    { name: 'Photoshop', tag: 'Creative Assets' },
                  ].map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 flex flex-col justify-between hover:scale-[1.02] transition-transform"
                    >
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">
                        {skill.name}
                      </span>
                      <span className="text-[9.5px] text-purple-600 dark:text-purple-400 font-mono mt-0.5 truncate">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Experience Card */}
          <div id="experience" className="lg:col-span-5 rounded-3xl bg-white/80 dark:bg-[#1e1e1e]/85 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 space-y-4 flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <Layers className="text-blue-500" size={18} />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isEs ? 'Trayectoria & Experiencia' : 'Experience & Roles'}
              </h2>
            </div>

            <div className="space-y-3">
              {t.experienceList.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-[#252526] border border-black/5 dark:border-white/5 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                    {exp.company}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= 5. CONTACT CARD ================= */}
        <section id="contact" className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isEs ? '¿Listo para colaborar en tu próximo proyecto?' : 'Ready to build your next project?'}
            </h2>
            <p className="text-blue-100 text-sm max-w-xl">
              {isEs
                ? 'Disponible para posiciones como Desarrollador Junior / FullStack y proyectos freelance.'
                : 'Available for Junior FullStack developer positions and freelance projects.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleCopyEmail}
              className="px-5 py-3 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-lg transition-all active:scale-95"
            >
              {copiedEmail ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
              <span>{copiedEmail ? (isEs ? 'Email Copiado!' : 'Copied!') : (isEs ? 'Copiar Correo' : 'Copy Email')}</span>
            </button>

            <a
              href={`mailto:${email}?subject=Propuesta%20de%20Trabajo`}
              className="px-5 py-3 rounded-2xl bg-black/20 hover:bg-black/30 text-white border border-white/30 font-bold text-xs sm:text-sm flex items-center gap-2 no-underline transition-all active:scale-95"
            >
              <MessageSquare size={14} />
              <span>{isEs ? 'Enviar Mensaje' : 'Send Message'}</span>
            </a>
          </div>
        </section>

        {/* ================= 6. FOOTER / DERECHOS RESERVADOS ================= */}
        <footer className="rounded-2xl sm:rounded-3xl bg-white/70 dark:bg-[#1e1e1e]/70 backdrop-blur-xl border border-black/10 dark:border-white/10 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 select-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {isEs ? 'Disponible para nuevas oportunidades' : 'Available for new opportunities'}
            </span>
          </div>

          <div className="text-center font-medium">
            <span>© 2026 Dennis Fuentes. {isEs ? 'Todos los derechos reservados.' : 'All rights reserved.'}</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 dark:text-slate-500">
            <span> macOS Edition</span>
            <span>•</span>
            <span>v1.0</span>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default MacOSLandingPage;

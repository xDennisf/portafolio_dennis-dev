import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../ui/Win98Icon';
import { LanguageSelector } from '../ui/LanguageSelector';
import { OSSwitcherModal } from '../os/OSSwitcherModal';
import { MacOSLandingPage } from './MacOSLandingPage';

export const LandingPage: React.FC = () => {
  const { switchToOS, isMuted, toggleMute } = useOS();
  const { t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { activeOS, openOSSwitcher, isOSSwitcherOpen } = useOSTheme();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [selectedFolder, setSelectedFolder] = useState<string>('all');
  const [clippyOpen, setClippyOpen] = useState(false);
  const [clippyMsgIndex, setClippyMsgIndex] = useState(0);

  // When activeOS is macOS, render the native macOS Sequoia Landing Page
  if (activeOS === 'macos') {
    return <MacOSLandingPage />;
  }

  const clippyMessages = t.clippy.landingMessages;

  const handleNextClippyTip = () => {
    soundEngine.playDing();
    setClippyOpen(true);
    setClippyMsgIndex((prev) => (prev + 1) % clippyMessages.length);
  };

  const handleToggleClippy = () => {
    soundEngine.playDing();
    setClippyOpen((prev) => !prev);
  };

  const projects = t.projectsList;

  const visibleProjects = projects.filter((p) =>
    selectedFolder === 'all' ? true : p.category === selectedFolder
  );

  const activeProject = projects[currentProjectIndex] || projects[0];

  const handleContactAction = (subject = 'Contacto - Dennis Fuentes FullStack') => {
    soundEngine.playDing();
    window.location.href = `mailto:dennisaroldo1@gmail.com?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <div
      className={`landing-view os-win98 ${isDark ? 'theme-dark dark' : ''} min-h-screen w-full font-sans select-none overflow-x-hidden p-2 sm:p-4 md:p-6 lg:p-8 flex justify-center transition-colors duration-200 ${
        isDark ? 'bg-[#0b0f19] text-[#f1f5f9]' : 'bg-[#008080] text-black'
      }`}
    >
      <OSSwitcherModal />
      {/* Master Windows 98 Bento Container */}
      <div className="w-full max-w-[1340px] bg-[#c0c0c0] window shadow-[4px_4px_10px_rgba(0,0,0,0.6)] flex flex-col p-1.5 space-y-1.5">

        {/* ================= MASTER TITLE BAR (Fully Responsive) ================= */}
        <div className="title-bar py-1.5 px-2.5 sm:px-3 min-h-[36px] flex items-center justify-between gap-2.5 overflow-hidden">
          <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-sm truncate min-w-0 flex-1 sm:flex-initial">
            <Win98Icon name="logo" size={16} />
            <span className="truncate">Dennis Fuentes - Portfolio</span>
          </div>
          <div className="title-bar-controls flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Top Switch OS Button with extra wide padding */}
            <button
              onClick={openOSSwitcher}
              className="h-[25px] flex items-center gap-2 text-xs font-bold font-sans cursor-pointer shrink-0"
              style={{ minWidth: 'max-content', paddingLeft: '14px', paddingRight: '16px' }}
              title="Cambiar Sistema Operativo (Windows 11, macOS, Ubuntu, Win98)"
              aria-label="Cambiar Sistema Operativo"
            >
              <span className="text-xs sm:text-sm">🖥️</span>
              <span className="hidden md:inline font-sans text-[11px] font-bold uppercase tracking-normal pr-1">Cambiar OS</span>
              <span className="hidden sm:inline md:hidden font-sans text-[10px] font-bold uppercase tracking-normal pr-1">OS</span>
            </button>

            {/* Top Dark Mode Toggle Button with extra wide padding */}
            <button
              onClick={toggleTheme}
              className="h-[25px] flex items-center gap-2 text-xs font-bold font-sans cursor-pointer shrink-0"
              style={{ minWidth: 'max-content', paddingLeft: '14px', paddingRight: '16px' }}
              title={isDark ? "Cambiar a Modo Claro / Clásico" : "Cambiar a Modo Oscuro"}
              aria-label="Cambiar Tema"
            >
              <span className="text-xs sm:text-sm">{isDark ? '☀️' : '🌙'}</span>
              <span className="hidden sm:inline font-sans text-[11px] font-bold uppercase tracking-normal pr-1">{isDark ? 'Claro' : 'Oscuro'}</span>
            </button>

            <button aria-label="Minimize" style={{ width: '20px', height: '20px', minWidth: '20px' }} />
            <button aria-label="Maximize" style={{ width: '20px', height: '20px', minWidth: '20px' }} />
            <button aria-label="Close" style={{ width: '20px', height: '20px', minWidth: '20px' }} />
          </div>
        </div>

        {/* ================= HEADER NAVBAR / TOOLBAR (Enlarged for High Visibility) ================= */}
        <header className="bg-[#c0c0c0] dark:bg-[#1e293b] p-1.5 sm:p-2 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] flex flex-col md:flex-row md:items-center justify-between gap-2 sm:gap-3 text-xs">
          {/* Top Row on Mobile: Brand on Left, Language & Sound on Right */}
          <div className="flex items-center justify-between gap-2 w-full md:w-auto">
            {/* Left Brand Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 sm:py-1.5 bg-[#dfdfdf] dark:bg-[#0f172a] border border-t-[#808080] border-l-[#808080] border-b-white border-r-white font-mono font-black text-xs sm:text-sm shrink-0 shadow-[inset_1px_1px_0px_#000]">
              <span className="text-[#000080] dark:text-[#38bdf8]">&lt;/&gt;</span>
              <span className="truncate max-w-[200px] sm:max-w-none">DENNISFUENTES_DEV.EXE</span>
            </div>

            {/* Mobile Controls (Language Dropdown + Audio Mute) */}
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <LanguageSelector compact />
              <button
                onClick={toggleMute}
                className="p-1.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] dark:bg-[#334155] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white flex items-center justify-center cursor-pointer shrink-0"
                title={isMuted ? 'Activar sonido' : 'Silenciar sonido'}
              >
                <Win98Icon name={isMuted ? 'mute' : 'speaker'} size={16} />
              </button>
            </div>
          </div>

          {/* Section Navigation Links: Hidden on Mobile, Centered on Desktop */}
          <nav className="hidden md:flex items-center justify-center gap-1.5 flex-1 px-1">
            <a
              href="#hero"
              onClick={() => soundEngine.playClick()}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white font-bold text-xs sm:text-[13px] shrink-0 text-center tracking-wide"
            >
              INICIO
            </a>
            <a
              href="#projects"
              onClick={() => soundEngine.playClick()}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white font-bold text-xs sm:text-[13px] shrink-0 text-center tracking-wide"
            >
              {t.featuredProjects}
            </a>
            <a
              href="#skills"
              onClick={() => soundEngine.playClick()}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white font-bold text-xs sm:text-[13px] shrink-0 text-center tracking-wide"
            >
              {t.skills}
            </a>
            <a
              href="#experience"
              onClick={() => soundEngine.playClick()}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white font-bold text-xs sm:text-[13px] shrink-0 text-center tracking-wide"
            >
              {t.experience}
            </a>
          </nav>

          {/* Action Tools: Desktop Right Toolbar + Mobile Dedicated Full-Width OS Button */}
          <div className="flex items-center gap-1.5 shrink-0 w-full md:w-auto">
            {/* Desktop Controls (Hidden on Mobile) */}
            <div className="hidden md:flex items-center gap-1.5">
              <LanguageSelector compact />
              <button
                onClick={toggleMute}
                className="p-1.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] dark:bg-[#334155] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white flex items-center justify-center cursor-pointer shrink-0"
                title={isMuted ? 'Activar sonido' : 'Silenciar sonido'}
              >
                <Win98Icon name={isMuted ? 'mute' : 'speaker'} size={16} />
              </button>
            </div>

            {/* Switch to OS Mode Button (Full width on Mobile, Compact on Desktop) */}
            <button
              onClick={switchToOS}
              className="w-full md:w-auto px-4 py-1.5 sm:py-2 font-black text-xs sm:text-[13px] border border-t-white border-l-white border-b-black border-r-black bg-[#dfdfdf] hover:bg-white active:border-t-black active:border-l-black active:border-b-white active:border-r-white flex items-center justify-center gap-2 cursor-pointer shadow-sm shrink-0 text-[#000080]"
            >
              <Win98Icon name="logo" size={16} />
              <span>{t.switchToOS}</span>
            </button>
          </div>
        </header>

        {/* ================= HERO SECTION (2-COL BENTO) (+5% Height) ================= */}
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
          {/* Left Column: Bio + Grid Notebook Pattern in Sunken Panel */}
          <div className="lg:col-span-7 window bg-[#c0c0c0] p-1 flex flex-col justify-between">
            <div className="title-bar py-1 px-1.5">
              <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-[13px]">
                <Win98Icon name="notepad" size={15} />
                <span>C:\DENNISFUENTES\BIO.TXT</span>
              </div>
              <div className="title-bar-controls">
                <button aria-label="Minimize" />
                <button aria-label="Maximize" />
                <button aria-label="Close" />
              </div>
            </div>

            <div
              className={`flex-1 p-7 sm:p-9 border-2 border-[#808080] m-1 shadow-[inset_1px_1px_0px_#000] flex flex-col justify-between space-y-4.5 transition-colors min-h-[380px] lg:min-h-[415px] ${
                isDark ? 'bg-[#0f172a] text-[#f1f5f9]' : 'bg-white text-black'
              }`}
              style={{
                backgroundImage: isDark
                  ? 'linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)'
                  : 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              <div className="space-y-3.5">
                {/* Tag Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-[#000080] dark:bg-[#1e1b4b] text-white border border-t-white border-l-white border-b-black border-r-black text-xs font-mono font-bold shadow-sm">
                  <span>{t.heyImDennis}</span>
                </div>

                {/* Main Headline (2 Renglones) */}
                <h1 className={`text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.05] ${isDark ? 'text-white' : 'text-black'}`}>
                  <span className="block">FULLSTACK</span>
                  <span className="block">DEVELOPER</span>
                </h1>

                {/* Subtitle */}
                <p className={`text-xs sm:text-sm font-sans leading-relaxed max-w-md ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                  {t.bio}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2.5 pt-2.5">
                  <a
                    href="#projects"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-1.5 bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-black dark:text-white border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t.viewWork}</span>
                    <span>↗</span>
                  </a>

                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=dennisaroldo1@gmail.com&su=Solicitud%20de%20CV%20-%20Dennis%20Fuentes%20FullStack"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playDing()}
                    className="px-4 py-1.5 bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-black dark:text-white border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase flex items-center gap-1 cursor-pointer no-underline"
                  >
                    <span>{t.downloadResume}</span>
                    <span>↓</span>
                  </a>
                </div>
              </div>

              {/* Social Connect */}
              <div className="pt-4 border-t border-dashed border-gray-300 dark:border-gray-700">
                <div className="text-[11px] font-bold text-gray-700 dark:text-white uppercase mb-2">
                  {t.connectWithMe}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    {
                      name: 'GitHub',
                      tag: 'xDennisf',
                      icon: 'folder',
                      link: 'https://github.com/xDennisf',
                    },
                    {
                      name: 'LinkedIn',
                      tag: 'Dennis Fuentes',
                      icon: 'about',
                      link: 'https://www.linkedin.com/in/dennis-fuentes-442065166/',
                    },
                    {
                      name: 'Email',
                      tag: 'Gmail',
                      icon: 'contact',
                      onClick: () => handleContactAction(),
                    },
                  ].map((s, idx) => (
                    s.link ? (
                      <a
                        key={idx}
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playClick()}
                        className="px-2.5 py-1.5 bg-[#c0c0c0] hover:bg-white dark:bg-[#1e293b] dark:hover:bg-[#334155] text-black dark:text-white border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white flex items-center gap-1.5 cursor-pointer no-underline text-xs font-bold font-sans shadow-sm"
                        title={`Abrir ${s.name}: ${s.link}`}
                      >
                        <Win98Icon name={s.icon} size={15} />
                        <span className="tracking-tight">{s.name}</span>
                        <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono font-normal bg-[#dfdfdf] dark:bg-[#0f172a] px-1 border border-[#808080]">
                          {s.tag}
                        </span>
                      </a>
                    ) : (
                      <button
                        key={idx}
                        onClick={() => {
                          if (s.onClick) s.onClick();
                        }}
                        className="px-2.5 py-1.5 bg-[#c0c0c0] hover:bg-white dark:bg-[#1e293b] dark:hover:bg-[#334155] text-black dark:text-white border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white flex items-center gap-1.5 cursor-pointer text-xs font-bold font-sans shadow-sm"
                        title={s.name}
                      >
                        <Win98Icon name={s.icon} size={15} />
                        <span className="tracking-tight">{s.name}</span>
                        <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono font-normal bg-[#dfdfdf] dark:bg-[#0f172a] px-1 border border-[#808080]">
                          {s.tag}
                        </span>
                      </button>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: MS Paint Avatar + Code Snippet Window */}
          <div className="lg:col-span-5 window bg-[#c0c0c0] p-1 flex flex-col justify-between space-y-1.5">
            <div className="title-bar py-1 px-1.5">
              <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-[13px]">
                <Win98Icon name="paint" size={15} />
                <span>MS Paint - Portrait.bmp</span>
              </div>
              <div className="title-bar-controls">
                <button aria-label="Minimize" />
                <button aria-label="Maximize" />
                <button aria-label="Close" />
              </div>
            </div>

            {/* Canvas / Portrait Area: Palette on the Left + Presentation Image taking the rest proportionally */}
            <div className="p-2.5 bg-[#808080] dark:bg-[#0b0f19] border-2 border-[#808080] flex items-stretch gap-2.5 shadow-[inset_1px_1px_0px_#000] flex-1 min-h-[175px]">
              {/* Color Palette on the Left Side (2 cols x 7 rows) */}
              <div className="grid grid-cols-2 gap-1 bg-white dark:bg-[#1e293b] p-1.5 border border-black dark:border-gray-700 shrink-0 shadow-sm content-center">
                {['#000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#fff', '#c0c0c0', '#f00', '#ff0', '#0f0', '#0ff', '#00f'].map((c, i) => (
                  <div key={i} className="w-4 h-3.5 border border-gray-400" style={{ backgroundColor: c }} />
                ))}
              </div>

              {/* Presentation Portrait Image occupying full remaining space */}
              <div className="bg-white dark:bg-[#0f172a] p-3.5 border-2 border-black dark:border-gray-700 shadow-md flex-1 flex flex-col items-center justify-center">
                <div className="w-20 h-20 sm:w-22 sm:h-22 bg-gradient-to-tr from-[#000080] via-[#1084d0] to-[#38bdf8] rounded-full border border-black dark:border-gray-600 flex items-center justify-center text-4xl sm:text-5xl shadow-inner mb-2">
                  👨‍💻
                </div>
                <span className="font-bold text-sm sm:text-base text-[#000080] dark:text-[#38bdf8]">Dennis Fuentes</span>
                <span className="text-xs text-gray-600 dark:text-gray-400 font-mono font-semibold">FullStack Developer</span>
              </div>
            </div>

            {/* DOS / Code Snippet Box (Enlarged for High Legibility) */}
            <div className="bg-[#000080] dark:bg-[#090d16] border-2 border-[#808080] p-4 sm:p-5 text-white font-mono text-xs sm:text-[13px] leading-relaxed select-text shadow-[inset_1px_1px_0px_#000]">
              <div className="text-yellow-300 dark:text-yellow-400 font-black text-xs sm:text-sm mb-1.5 flex items-center gap-1.5">
                <span className="text-emerald-400">&gt;</span>
                <span>const developer = &#123;</span>
              </div>
              <div className="pl-4 sm:pl-5 space-y-1 text-gray-200">
                <div>
                  <span className="text-emerald-300 font-semibold">code:</span>{' '}
                  <span className="text-cyan-300 font-bold">'{t.codeSnippet.code}'</span>,
                </div>
                <div>
                  <span className="text-emerald-300 font-semibold">builds:</span>{' '}
                  <span className="text-cyan-300 font-bold">'{t.codeSnippet.builds}'</span>,
                </div>
                <div>
                  <span className="text-emerald-300 font-semibold">deploy:</span>{' '}
                  <span className="text-cyan-300 font-bold">'{t.codeSnippet.deploy}'</span>,
                </div>
                <div>
                  <span className="text-emerald-300 font-semibold">passion:</span>{' '}
                  <span className="text-cyan-300 font-bold">'{t.codeSnippet.passion}'</span>
                </div>
              </div>
              <div className="text-yellow-300 dark:text-yellow-400 font-black text-xs sm:text-sm mt-1.5">&#125;;</div>
            </div>
          </div>
        </section>

        {/* ================= SECTION: FEATURED PROJECTS (WINDOWS 98 EXPLORER) ================= */}
        <section id="projects" className="window bg-[#c0c0c0] p-1.5 flex flex-col space-y-1.5">
          {/* Explorer Title Bar */}
          <div className="title-bar py-1 px-1.5">
            <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-[13px]">
              <Win98Icon name="explorer" size={15} />
              <span>
                {t.explorer.title}{selectedFolder !== 'all' ? `\\${selectedFolder}` : ''}
              </span>
            </div>
            <div className="title-bar-controls">
              <button aria-label="Minimize" />
              <button aria-label="Maximize" />
              <button aria-label="Close" />
            </div>
          </div>

          {/* Windows 98 Explorer Menu Bar */}
          <div className="flex items-center gap-3 px-2.5 py-1 border-b border-[#808080] bg-[#c0c0c0] dark:bg-[#1e293b] text-xs select-none text-black dark:text-gray-200">
            <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1.5 py-0.5 font-sans font-medium">{t.explorer.menu.file}</span>
            <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1.5 py-0.5 font-sans font-medium">{t.explorer.menu.edit}</span>
            <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1.5 py-0.5 font-sans font-medium">{t.explorer.menu.view}</span>
            <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1.5 py-0.5 font-sans font-medium">{t.explorer.menu.tools}</span>
            <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1.5 py-0.5 font-sans font-medium">{t.explorer.menu.help}</span>
          </div>

          {/* Address Toolbar */}
          <div className="flex items-center gap-2 px-2.5 py-1.5 bg-[#c0c0c0] dark:bg-[#1e293b] border-b border-[#808080] text-xs">
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300 font-sans">{t.explorer.address}</span>
            <div className="flex-1 bg-white dark:bg-[#0f172a] dark:text-[#f1f5f9] border border-[#808080] shadow-[inset_1px_1px_0px_#000] px-2.5 py-1 flex items-center gap-2 font-mono text-xs text-black">
              <Win98Icon name="folder" size={15} />
              <span className="font-bold">C:\Projects\{selectedFolder !== 'all' ? selectedFolder : ''}</span>
            </div>
          </div>

          {/* Main Dual-Pane Explorer Window Container */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-2 border-[#808080] bg-white dark:bg-[#0f172a] shadow-[inset_1px_1px_0px_#000] min-h-[480px]">
            {/* Left Pane: Folders Tree (md:col-span-4 lg:col-span-3) */}
            <div className="md:col-span-4 lg:col-span-3 border-r-2 border-[#808080] bg-[#dfdfdf] dark:bg-[#0f172a] p-3 flex flex-col justify-between text-xs select-none">
              <div className="space-y-2">
                {/* Folders Pane Header */}
                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#808080] font-bold text-xs text-gray-800 dark:text-gray-200">
                  <span className="font-sans tracking-wide uppercase">{t.explorer.foldersTitle}</span>
                  <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400 font-bold">{t.explorer.treeView}</span>
                </div>

                {/* Tree Root: Desktop */}
                <div className="space-y-1.5 font-sans text-xs">
                  <div className="flex items-center gap-2 text-black dark:text-gray-200 font-bold pl-1">
                    <Win98Icon name="explorer" size={16} />
                    <span>{t.explorer.desktop}</span>
                  </div>

                  {/* Root: C: Drive */}
                  <div className="pl-4 space-y-1.5 border-l-2 border-dotted border-gray-500 ml-2">
                    <div className="flex items-center gap-2 font-bold text-[#000080] dark:text-[#38bdf8]">
                      <Win98Icon name="projects" size={16} />
                      <span>{t.explorer.projectsRoot}</span>
                    </div>

                    {/* Folder Categories */}
                    <div className="pl-4 space-y-1.5 border-l-2 border-dotted border-gray-500 ml-2">
                      {[
                        { key: 'all', label: t.explorer.allFolders, count: projects.length },
                        { key: 'Web', label: t.explorer.webFolder, count: projects.filter(p => p.category === 'Web').length },
                        { key: 'Fullstack', label: t.explorer.fullstackFolder, count: projects.filter(p => p.category === 'Fullstack').length },
                        { key: 'Design', label: t.explorer.designFolder, count: projects.filter(p => p.category === 'Design').length },
                      ].map((folder) => {
                        const isFolderSelected = selectedFolder === folder.key;
                        return (
                          <div
                            key={folder.key}
                            onClick={() => {
                              soundEngine.playClick();
                              setSelectedFolder(folder.key);
                              const matching = projects.filter(p => folder.key === 'all' || p.category === folder.key);
                              if (matching.length > 0) {
                                const idx = projects.findIndex(p => p.id === matching[0].id);
                                if (idx !== -1) setCurrentProjectIndex(idx);
                              }
                            }}
                            className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded cursor-pointer transition-none ${
                              isFolderSelected
                                ? 'bg-[#000080] dark:bg-[#2563eb] text-white font-bold shadow-sm'
                                : 'hover:bg-gray-300 dark:hover:bg-slate-800 text-black dark:text-gray-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <Win98Icon name="folder" size={15} />
                              <span className="truncate font-semibold text-xs">{folder.label}</span>
                            </div>
                            <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                              isFolderSelected ? 'text-yellow-300 font-bold bg-blue-900/50' : 'text-gray-600 dark:text-gray-400 font-bold'
                            }`}>
                              [{folder.count}]
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Tip in Folders Pane */}
              <div className="pt-2.5 mt-3 border-t border-[#808080] text-[11px] text-gray-600 dark:text-gray-400 font-mono space-y-0.5">
                <div>{t.explorer.dirLabel}</div>
                <div>{t.explorer.capacityLabel}</div>
              </div>
            </div>

            {/* Right Pane: Files Table + Live Selected Preview (md:col-span-8 lg:col-span-9) */}
            <div className="md:col-span-8 lg:col-span-9 bg-white dark:bg-[#0b0f19] flex flex-col justify-between">
              {/* File List Table */}
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-[13px] border-collapse font-sans">
                  <thead>
                    <tr className="bg-[#c0c0c0] dark:bg-[#1e293b] border-b-2 border-[#808080] select-none text-xs font-bold text-black dark:text-gray-200">
                      <th className="p-2.5 border-r border-[#808080] uppercase tracking-wide">{t.explorer.colFilename}</th>
                      <th className="p-2.5 border-r border-[#808080] hidden sm:table-cell uppercase tracking-wide">{t.explorer.colType}</th>
                      <th className="p-2.5 border-r border-[#808080] hidden md:table-cell uppercase tracking-wide">{t.explorer.colStack}</th>
                      <th className="p-2.5 text-center uppercase tracking-wide">{t.explorer.colAction}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleProjects.map((proj) => {
                      const isSelected = activeProject.id === proj.id;
                      const globalIdx = projects.findIndex(p => p.id === proj.id);
                      return (
                        <tr
                          key={proj.id}
                          onClick={() => {
                            soundEngine.playClick();
                            setCurrentProjectIndex(globalIdx);
                          }}
                          className={`cursor-pointer transition-none select-none border-b border-gray-200 dark:border-gray-800 ${
                            isSelected
                              ? 'bg-[#000080] dark:bg-[#2563eb] text-white font-bold'
                              : 'hover:bg-gray-100 dark:hover:bg-slate-800/70 text-black dark:text-gray-200 even:bg-gray-50 dark:even:bg-[#0f172a]/50'
                          }`}
                        >
                          <td className="p-3 flex items-center gap-2.5 truncate">
                            <span className="text-xl filter drop-shadow-sm">{proj.icon.split(' ')[0]}</span>
                            <span className="font-bold text-xs sm:text-[13px]">{proj.filename}</span>
                          </td>
                          <td className="p-3 text-xs hidden sm:table-cell font-mono font-medium">
                            {proj.categoryLabel}
                          </td>
                          <td className="p-3 hidden md:table-cell">
                            <div className="flex flex-wrap gap-1.5">
                              {proj.tags.map(tag => (
                                <span
                                  key={tag}
                                  className={`text-[10px] sm:text-[11px] px-2 py-0.5 font-mono font-bold border shadow-sm ${
                                    isSelected
                                      ? 'bg-white text-black border-white'
                                      : 'bg-[#dfdfdf] dark:bg-[#1e293b] text-black dark:text-gray-200 border-[#808080]'
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 text-center">
                            <a
                              href={proj.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                soundEngine.playClick();
                              }}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 border text-xs font-bold no-underline shadow-sm active:translate-x-0.5 active:translate-y-0.5 ${
                                isSelected
                                  ? 'bg-white text-[#000080] border-white hover:bg-yellow-100'
                                  : 'bg-[#c0c0c0] dark:bg-[#334155] text-black dark:text-white border-t-white border-l-white border-b-black border-r-black hover:bg-[#dfdfdf] dark:hover:bg-[#475569]'
                              }`}
                            >
                              <span>{t.explorer.viewRepo}</span>
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Live Preview Box for Selected Project (Enlarged Graphical Visualizer) */}
              <div className="border-t-2 border-[#808080] bg-[#dfdfdf] dark:bg-[#0f172a] p-5 sm:p-6 flex flex-col md:flex-row items-stretch gap-5 sm:gap-7 shadow-[inset_1px_1px_0px_#fff]">
                {/* Visual Banner Preview - Large Graphic Window */}
                <div
                  className="w-full md:w-80 lg:w-96 min-h-[190px] sm:min-h-[220px] rounded border-2 border-black flex flex-col items-center justify-center text-center shadow-[4px_4px_0px_rgba(0,0,0,0.6)] p-5 shrink-0 transition-all relative overflow-hidden group"
                  style={{ backgroundColor: activeProject.color }}
                >
                  {/* Subtle retro dot pattern */}
                  <div
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(#fff 1.5px, transparent 1.5px)',
                      backgroundSize: '14px 14px',
                    }}
                  />

                  <div className="text-6xl sm:text-7xl md:text-8xl filter drop-shadow group-hover:scale-110 transition-transform z-10 mb-2">
                    {activeProject.icon}
                  </div>
                  <div className="font-black text-lg sm:text-xl uppercase text-black tracking-wider leading-none z-10">
                    {activeProject.title}
                  </div>
                  <div className="mt-3 z-10 inline-block px-3 py-1 bg-white/95 border border-black text-[11px] font-mono font-black text-[#000080] shadow-sm">
                    {activeProject.categoryLabel.toUpperCase()}
                  </div>
                </div>

                {/* Information Details Panel */}
                <div className="flex-1 flex flex-col justify-between space-y-3 text-black dark:text-gray-200 select-text">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#808080] pb-2">
                      <h4 className="font-black text-lg sm:text-xl text-[#000080] dark:text-[#38bdf8] uppercase tracking-tight">
                        {activeProject.title} • <span className="font-mono text-xs sm:text-sm text-gray-700 dark:text-gray-400">{activeProject.filename}</span>
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono bg-white dark:bg-[#1e293b] text-black dark:text-white px-2.5 py-0.5 border border-[#808080] font-bold">
                          💾 {t.explorer.sizeLabel} {activeProject.size}
                        </span>
                        <span className="text-[11px] font-mono bg-blue-100 dark:bg-[#1e1b4b] text-[#000080] dark:text-[#38bdf8] px-2.5 py-0.5 border border-[#808080] font-bold">
                          {t.explorer.activeLabel}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-gray-800 dark:text-gray-300 leading-relaxed font-sans">
                      {activeProject.subtitle}
                    </p>

                    {/* Tags List */}
                    <div className="pt-1.5">
                      <div className="text-[11px] font-black text-gray-700 dark:text-gray-200 uppercase font-mono mb-1.5">
                        {t.explorer.techUsed}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.tags.map(t => (
                          <span
                            key={t}
                            className="text-xs font-mono bg-white dark:bg-[#1e293b] text-black dark:text-white px-2.5 py-1 border border-t-white border-l-white border-b-black border-r-black font-bold shadow-sm"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-dashed border-gray-400 dark:border-gray-600">
                    <div className="text-xs font-mono text-gray-600 dark:text-gray-400 font-bold">
                      ID: <span className="font-black text-black dark:text-white">{activeProject.id}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playClick()}
                        className="px-5 py-2.5 bg-[#000080] hover:bg-[#1084d0] text-white font-black text-xs sm:text-[13px] uppercase flex items-center gap-2 shadow-[2px_2px_0px_#000] no-underline cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                      >
                        <Win98Icon name="folder" size={16} />
                        <span>{t.explorer.openProject}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Explorer Status Bar */}
          <div className="flex items-center justify-between px-3 py-1 bg-[#c0c0c0] dark:bg-[#1e293b] border-t border-[#808080] text-[11px] text-gray-700 dark:text-gray-300 font-mono select-none">
            <span>{t.explorer.statusCount(visibleProjects.length, projects.length)}</span>
            <span className="font-mono font-bold text-[#000080] dark:text-[#38bdf8]">C:\Projects\{activeProject.filename}</span>
            <span>{t.explorer.statusReady}</span>
          </div>
        </section>

        {/* ================= EXPANDED SKILLS MATRIX (BELOW PROJECTS) ================= */}
        <section id="skills" className="window bg-[#c0c0c0] p-1.5 flex flex-col space-y-1.5">
          <div className="title-bar py-1 px-1.5">
            <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-[13px]">
              <Win98Icon name="folder" size={15} />
              <span>SKILLS_MATRIX.EXE - [ {t.skills} ]</span>
            </div>
            <div className="title-bar-controls">
              <button aria-label="Minimize" />
              <button aria-label="Maximize" />
              <button aria-label="Close" />
            </div>
          </div>

          <div className={`p-5 sm:p-6 border border-[#808080] shadow-[inset_1px_1px_0px_#000] grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 select-text ${isDark ? 'bg-[#0b0f19]' : 'bg-white'}`}>
            {/* Category 1: Frontend */}
            <div className={`border border-t-white border-l-white border-b-[#808080] border-r-[#808080] p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm ${isDark ? 'bg-[#0f172a]' : 'bg-[#dfdfdf]'}`}>
              <div className="flex items-center justify-between border-b border-[#808080] pb-2 font-bold text-xs sm:text-sm text-[#000080] dark:text-[#38bdf8]">
                <div className="flex items-center gap-2">
                  <Win98Icon name="about" size={18} />
                  <span className="tracking-wide">FRONTEND</span>
                </div>
                <span className={`text-[11px] font-mono px-2 py-0.5 border border-gray-400 font-bold ${isDark ? 'bg-[#1e293b] text-gray-300' : 'bg-white text-gray-600'}`}>UI / SPA</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { name: 'React', icon: 'about' },
                  { name: 'TypeScript', icon: 'doc' },
                  { name: 'JavaScript', icon: 'doc' },
                  { name: 'Tailwind CSS', icon: 'paint' },
                  { name: 'HTML5 / CSS3', icon: 'about' },
                  { name: 'Next.js', icon: 'explorer' },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-2.5 py-2.5 sm:py-3 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white text-xs sm:text-[13px] font-mono font-black shadow-sm ${
                      isDark ? 'bg-[#1e293b] text-white hover:bg-blue-900/40' : 'bg-white text-black hover:bg-[#f0f9ff]'
                    }`}
                  >
                    <Win98Icon name={s.icon} size={18} />
                    <span className="truncate">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 2: Backend & Database */}
            <div className={`border border-t-white border-l-white border-b-[#808080] border-r-[#808080] p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm ${isDark ? 'bg-[#0f172a]' : 'bg-[#dfdfdf]'}`}>
              <div className="flex items-center justify-between border-b border-[#808080] pb-2 font-bold text-xs sm:text-sm text-[#000080] dark:text-[#38bdf8]">
                <div className="flex items-center gap-2">
                  <Win98Icon name="restart" size={18} />
                  <span className="tracking-wide">BACKEND & DB</span>
                </div>
                <span className={`text-[11px] font-mono px-2 py-0.5 border border-gray-400 font-bold ${isDark ? 'bg-[#1e293b] text-gray-300' : 'bg-white text-gray-600'}`}>SERVER</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { name: 'Node.js', icon: 'restart' },
                  { name: 'PostgreSQL', icon: 'explorer' },
                  { name: 'Express', icon: 'restart' },
                  { name: 'REST APIs', icon: 'explorer' },
                  { name: 'SQL', icon: 'folder' },
                  { name: 'Authentication', icon: 'contact' },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-2.5 py-2.5 sm:py-3 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white text-xs sm:text-[13px] font-mono font-black shadow-sm ${
                      isDark ? 'bg-[#1e293b] text-white hover:bg-blue-900/40' : 'bg-white text-black hover:bg-[#f0f9ff]'
                    }`}
                  >
                    <Win98Icon name={s.icon} size={18} />
                    <span className="truncate">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 3: Tools & Design */}
            <div className={`border border-t-white border-l-white border-b-[#808080] border-r-[#808080] p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm ${isDark ? 'bg-[#0f172a]' : 'bg-[#dfdfdf]'}`}>
              <div className="flex items-center justify-between border-b border-[#808080] pb-2 font-bold text-xs sm:text-sm text-[#000080] dark:text-[#38bdf8]">
                <div className="flex items-center gap-2">
                  <Win98Icon name="paint" size={18} />
                  <span className="tracking-wide">DEV TOOLS</span>
                </div>
                <span className={`text-[11px] font-mono px-2 py-0.5 border border-gray-400 font-bold ${isDark ? 'bg-[#1e293b] text-gray-300' : 'bg-white text-gray-600'}`}>WORKFLOW</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { name: 'Git & GitHub', icon: 'folder' },
                  { name: 'Figma (UI/UX)', icon: 'paint' },
                  { name: 'Vite / Tooling', icon: 'settings' },
                  { name: 'VS Code', icon: 'doc' },
                  { name: 'Docker / CI', icon: 'restart' },
                  { name: 'Photoshop', icon: 'paint' },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-2.5 py-2.5 sm:py-3 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white text-xs sm:text-[13px] font-mono font-black shadow-sm ${
                      isDark ? 'bg-[#1e293b] text-white hover:bg-blue-900/40' : 'bg-white text-black hover:bg-[#f0f9ff]'
                    }`}
                  >
                    <Win98Icon name={s.icon} size={18} />
                    <span className="truncate">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= BOTTOM GRID: EXPERIENCE & CONTACT CTA (+15% Height) ================= */}
        <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
          {/* Left: Experience Timeline (Windows 98 Log Window) */}
          <div className="lg:col-span-8 window bg-[#c0c0c0] p-1.5 flex flex-col justify-between space-y-1.5">
            <div className="title-bar py-1 px-1.5">
              <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-[13px]">
                <Win98Icon name="folder" size={15} />
                <span>CAREER_HISTORY.LOG</span>
              </div>
              <div className="title-bar-controls">
                <button aria-label="Minimize" />
                <button aria-label="Maximize" />
                <button aria-label="Close" />
              </div>
            </div>

            <div className={`p-5 sm:p-6 border border-[#808080] flex-1 shadow-[inset_1px_1px_0px_#000] select-text flex flex-col justify-between ${isDark ? 'bg-[#0f172a] text-[#f1f5f9]' : 'bg-white text-black'}`}>
              <div className="space-y-5 sm:space-y-6 relative border-l-2 border-[#808080] ml-2 pl-3.5">
                {t.experienceList.map((exp, idx) => (
                  <div key={idx} className="relative">
                    {/* Timeline Bullet */}
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-[#000080] dark:bg-[#38bdf8] border border-white" />

                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <h3 className={`font-bold text-xs sm:text-sm ${isDark ? 'text-white' : 'text-black'}`}>
                        {exp.title} • <span className={isDark ? 'text-[#38bdf8]' : 'text-[#000080]'}>{exp.company}</span>
                      </h3>
                      <span className={`text-[11px] font-mono px-1.5 py-0.5 border border-[#808080] ${isDark ? 'bg-[#1e293b] text-gray-300' : 'bg-[#dfdfdf] text-black'}`}>
                        {exp.period}
                      </span>
                    </div>
                    <p className={`text-xs sm:text-[13px] leading-relaxed mt-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {exp.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-dashed border-gray-300 dark:border-gray-700">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=dennisaroldo1@gmail.com&su=Solicitud%20de%20CV%20-%20Dennis%20Fuentes%20FullStack"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playDing()}
                  className="inline-block px-4 py-1.5 bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] text-black dark:text-white border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase cursor-pointer no-underline"
                >
                  {t.viewFullResume} →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact CTA Box with Clippy */}
          <div
            id="contact"
            className="lg:col-span-4 window bg-[#c0c0c0] p-1.5 flex flex-col justify-between space-y-1.5"
          >
            <div className="title-bar py-1 px-1.5">
              <div className="title-bar-text flex items-center gap-2 font-bold text-xs sm:text-[13px]">
                <Win98Icon name="contact" size={15} />
                <span>CONTACT_DAEMON.EXE</span>
              </div>
              <div className="title-bar-controls">
                <button aria-label="Minimize" />
                <button aria-label="Maximize" />
                <button aria-label="Close" />
              </div>
            </div>

            <div className="bg-[#000080] dark:bg-[#090d16] p-5 sm:p-6 text-white border border-[#808080] flex-1 flex flex-col justify-between space-y-5 shadow-[inset_1px_1px_0px_#000] relative overflow-hidden">
              <div className="space-y-2.5">
                <h2 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight leading-tight whitespace-pre-line">
                  {t.letsBuild}
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-200 leading-relaxed">
                  {t.availableFor}
                </p>
              </div>

              <div className="pt-3">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=dennisaroldo1@gmail.com&su=Contacto%20-%20Dennis%20Fuentes%20FullStack"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playDing()}
                  className="w-full py-2.5 sm:py-3 bg-[#c0c0c0] hover:bg-white dark:bg-[#1e293b] dark:text-white dark:hover:bg-[#334155] text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs sm:text-[13px] font-bold uppercase cursor-pointer shadow-sm flex items-center justify-center gap-2 no-underline"
                >
                  <Win98Icon name="contact" size={16} />
                  <span>{t.getInTouch}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOOTER / STATUS BAR ================= */}
        <footer className="status-bar text-[11px] text-gray-800 dark:text-gray-300 select-none">
          <div className="status-bar-field flex items-center gap-1">
            <Win98Icon name="about" size={12} />
            <span>{t.statusReady}</span>
          </div>

          <div className="status-bar-field flex items-center justify-center">
            <span>© 2026 Dennis Fuentes. All rights reserved.</span>
          </div>

          <div className="status-bar-field flex items-center justify-end font-mono text-[10px] text-gray-600 dark:text-gray-400">
            <span>PORTFOLIO_V1.0</span>
          </div>
        </footer>

      </div>

      {/* ================= PERSISTENT FLOATING CLIPPY ASSISTANT (Hidden when OS Switcher is Open) ================= */}
      {!isOSSwitcherOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[50] flex flex-col items-end pointer-events-auto select-none">
          {/* Retro Speech Balloon */}
          {clippyOpen && (
            <div className="mb-2 w-64 sm:w-72 bg-[#ffffcc] dark:bg-[#1e293b] text-black dark:text-gray-100 border-2 border-black dark:border-slate-500 rounded p-2.5 shadow-[4px_4px_12px_rgba(0,0,0,0.5)] text-xs animate-fadeIn relative select-text">
              {/* Speech Balloon Tail pointing to Clippy */}
              <div className="absolute -bottom-2 right-8 w-3 h-3 bg-[#ffffcc] dark:bg-[#1e293b] border-r-2 border-b-2 border-black dark:border-slate-500 transform rotate-45" />

              {/* Balloon Header */}
              <div className="flex items-center justify-between gap-1 pb-1 mb-1.5 border-b border-[#808080]">
                <div className="flex items-center gap-1 font-bold text-[11px] text-[#000080] dark:text-[#38bdf8]">
                  <span>📎</span>
                  <span>Clippy Assistant</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setClippyOpen(false);
                  }}
                  className="text-[10px] font-bold px-1.5 py-0 bg-[#dfdfdf] hover:bg-white dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white border border-t-white border-l-white border-b-black border-r-black cursor-pointer"
                  title="Minimizar Clippy"
                >
                  ✕
                </button>
              </div>

              {/* Tip / Message Body */}
              <p className="text-[11px] font-sans leading-relaxed text-gray-900 dark:text-gray-200 mb-2">
                "{clippyMessages[clippyMsgIndex % clippyMessages.length]}"
              </p>

              {/* Balloon Action Buttons */}
              <div className="flex items-center justify-between gap-1 pt-1 border-t border-dashed border-gray-400 dark:border-gray-600 text-[10px]">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    switchToOS();
                  }}
                  className="px-2 py-0.5 bg-[#000080] text-white hover:bg-[#1084d0] font-bold cursor-pointer shadow-sm"
                >
                  🪟 Modo OS ↗
                </button>
                <button
                  onClick={handleNextClippyTip}
                  className="px-2 py-0.5 bg-[#dfdfdf] hover:bg-white dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white font-bold cursor-pointer"
                >
                  {t.clippy.nextTip} →
                </button>
              </div>
            </div>
          )}

          {/* Floating Clippy Button Trigger */}
          <div
            onClick={handleToggleClippy}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#c0c0c0] dark:bg-[#1e293b] border-2 border-t-white border-l-white border-b-black border-r-black shadow-[3px_3px_8px_rgba(0,0,0,0.5)] cursor-pointer hover:bg-white dark:hover:bg-[#334155] active:scale-95 transition-all group"
            title={clippyOpen ? 'Minimizar Clippy' : 'Hablar con Clippy'}
          >
            <span className="text-2xl filter drop-shadow group-hover:scale-125 transition-transform animate-bounce">
              📎
            </span>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold font-sans text-black dark:text-white leading-none">
                Clippy
              </span>
              <span className="text-[9px] font-mono text-gray-600 dark:text-gray-400 leading-none">
                {clippyOpen ? 'Activo' : '¿Ayuda?'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;

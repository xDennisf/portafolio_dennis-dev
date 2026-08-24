import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../ui/Win98Icon';
import confetti from 'canvas-confetti';

export const LandingPage: React.FC = () => {
  const { switchToOS, isMuted, toggleMute } = useOS();
  const { language, setLanguage, t } = useLanguage();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const projects = t.landing.featuredProjects.projects;

  const handleNextProject = () => {
    soundEngine.playClick();
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrevProject = () => {
    soundEngine.playClick();
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleCopyEmail = () => {
    soundEngine.playDing();
    navigator.clipboard.writeText('dennisaroldo1@gmail.com');
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const activeProject = projects[currentProjectIndex] || projects[0];

  return (
    <div className="min-h-screen w-full bg-[#008080] text-black font-sans select-none overflow-x-hidden p-2 sm:p-4 md:p-6 lg:p-8 flex justify-center">
      {/* Master Windows 98 Bento Container */}
      <div className="w-full max-w-5xl bg-[#c0c0c0] window shadow-[4px_4px_10px_rgba(0,0,0,0.6)] flex flex-col p-1.5 space-y-1.5">

        {/* ================= MASTER TITLE BAR ================= */}
        <div className="title-bar">
          <div className="title-bar-text flex items-center gap-1.5 font-bold">
            <Win98Icon name="logo" size={14} />
            <span>{t.landing.pageTitle}</span>
          </div>
          <div className="title-bar-controls">
            <button aria-label="Minimize" />
            <button aria-label="Maximize" />
            <button aria-label="Close" />
          </div>
        </div>

        {/* ================= HEADER NAVBAR / TOOLBAR ================= */}
        <header className="bg-[#c0c0c0] p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] flex flex-wrap items-center justify-between gap-1 text-xs">
          {/* Left Brand Badge */}
          <div className="flex items-center gap-1 px-2 py-0.5 bg-[#dfdfdf] border border-t-[#808080] border-l-[#808080] border-b-white border-r-white font-mono font-bold text-xs">
            <span className="text-[#000080]">&lt;/&gt;</span>
            <span>{t.landing.brandBadge}</span>
          </div>

          {/* Navigation Links as 3D Buttons */}
          <nav className="hidden md:flex items-center gap-1">
            <a
              href="#hero"
              onClick={() => soundEngine.playClick()}
              className="px-2.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white font-bold"
            >
              {t.landing.nav.skills}
            </a>
            <a
              href="#projects"
              onClick={() => soundEngine.playClick()}
              className="px-2.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white font-bold"
            >
              {t.landing.nav.projects}
            </a>
            <a
              href="#experience"
              onClick={() => soundEngine.playClick()}
              className="px-2.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white font-bold"
            >
              {t.landing.nav.experience}
            </a>
            <a
              href="#certifications"
              onClick={() => soundEngine.playClick()}
              className="px-2.5 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white font-bold"
            >
              {t.landing.nav.certifications}
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5">
            {/* Retro Language Switcher (ES | EN) */}
            <div
              className="flex items-center bg-[#c0c0c0] border border-[#808080] p-0.5 shadow-[inset_1px_1px_0px_#000]"
              title={language === 'es' ? 'Cambiar a Inglés' : 'Switch to Spanish'}
            >
              <button
                onClick={() => setLanguage('es')}
                className={`px-1.5 py-0.5 text-[11px] font-bold font-mono cursor-pointer transition-none ${language === 'es'
                  ? 'bg-[#000080] text-white border border-t-black border-l-black border-b-white border-r-white'
                  : 'bg-[#c0c0c0] text-black hover:bg-[#dfdfdf]'
                  }`}
              >
                ES
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 text-[11px] font-bold font-mono cursor-pointer transition-none ${language === 'en'
                  ? 'bg-[#000080] text-white border border-t-black border-l-black border-b-white border-r-white'
                  : 'bg-[#c0c0c0] text-black hover:bg-[#dfdfdf]'
                  }`}
              >
                EN
              </button>
            </div>

            {/* Mute Audio Button */}
            <button
              onClick={toggleMute}
              className="p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white flex items-center justify-center cursor-pointer"
              title={isMuted ? t.common.soundMuted : t.common.soundActive}
            >
              <Win98Icon name={isMuted ? 'mute' : 'speaker'} size={15} />
            </button>

            {/* Switch to Full OS Mode */}
            <button
              onClick={switchToOS}
              className="px-3 py-1 font-bold text-xs border border-t-white border-l-white border-b-black border-r-black bg-[#dfdfdf] hover:bg-white active:border-t-black active:border-l-black active:border-b-white active:border-r-white flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Win98Icon name="logo" size={15} />
              <span>{t.common.openOsMode}</span>
            </button>
          </div>
        </header>

        {/* ================= HERO SECTION (2-COL BENTO) ================= */}
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
          {/* Left Column: Bio + Grid Notebook Pattern in Sunken Panel */}
          <div className="lg:col-span-7 window bg-[#c0c0c0] p-1 flex flex-col justify-between">
            <div className="title-bar">
              <div className="title-bar-text flex items-center gap-1">
                <Win98Icon name="notepad" size={13} />
                <span>C:\DEVELOPER\BIO.TXT</span>
              </div>
            </div>

            <div
              className="flex-1 p-6 sm:p-8 bg-white border-2 border-[#808080] m-1 shadow-[inset_1px_1px_0px_#000] flex flex-col justify-between space-y-4"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              <div className="space-y-3">
                {/* Tag Pill */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#000080] text-white border border-t-white border-l-white border-b-black border-r-black text-xs font-mono font-bold">
                  <span>{t.landing.hero.tag}</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-none">
                  {t.landing.hero.role1}<br />{t.landing.hero.role2}
                </h1>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm font-sans text-gray-800 leading-relaxed max-w-md">
                  {t.landing.hero.bio}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href="#projects"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-1.5 bg-[#c0c0c0] hover:bg-[#dfdfdf] text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t.landing.hero.viewWork}</span>
                    <span>↗</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="px-4 py-1.5 bg-[#c0c0c0] hover:bg-[#dfdfdf] text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t.landing.hero.downloadResume}</span>
                    <span>↓</span>
                  </button>
                </div>
              </div>

              {/* Social Connect */}
              <div className="pt-4 border-t border-dashed border-gray-300">
                <div className="text-[11px] font-bold text-gray-700 uppercase mb-1.5">
                  {t.landing.hero.connectWithMe}
                </div>
                <div className="flex items-center gap-1.5">
                  {[
                    { icon: 'folder', label: 'GitHub', link: 'https://github.com' },
                    { icon: 'about', label: 'LinkedIn', link: 'https://linkedin.com' },
                    { icon: 'mail', label: 'Email', onClick: handleCopyEmail },
                    { icon: 'trash', label: 'Humour', onClick: () => soundEngine.playDing() },
                  ].map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (s.onClick) s.onClick();
                        else {
                          soundEngine.playClick();
                          window.open(s.link, '_blank');
                        }
                      }}
                      className="w-8 h-8 bg-[#c0c0c0] hover:bg-[#dfdfdf] border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white flex items-center justify-center cursor-pointer"
                      title={s.label}
                    >
                      <Win98Icon name={s.icon} size={18} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: MS Paint Avatar + Code Snippet Window */}
          <div className="lg:col-span-5 window bg-[#c0c0c0] p-1 flex flex-col justify-between space-y-1.5">
            <div className="title-bar">
              <div className="title-bar-text flex items-center gap-1">
                <Win98Icon name="paint" size={13} />
                <span>{t.landing.hero.paintTitle}</span>
              </div>
              <div className="title-bar-controls">
                <button aria-label="Minimize" />
                <button aria-label="Maximize" />
              </div>
            </div>

            {/* Canvas / Portrait Area */}
            <div className="p-3 bg-[#808080] border-2 border-[#808080] flex flex-col items-center justify-center">
              <div className="bg-white p-2 border-2 border-black shadow-md w-full max-w-[220px] flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-tr from-[#000080] via-[#1084d0] to-[#38bdf8] rounded-full border border-black flex items-center justify-center text-4xl shadow-inner mb-1">
                  👨‍💻
                </div>
                <span className="font-bold text-xs text-[#000080]">Dennis Fuentes</span>
                <span className="text-[10px] text-gray-600 font-mono">Fullstack Developer</span>
              </div>

              {/* Paint Palette Row */}
              <div className="grid grid-rows-2 grid-flow-col gap-0.5 bg-white p-1 border border-black mt-2">
                {['#000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#fff', '#c0c0c0', '#f00', '#ff0', '#0f0', '#0ff', '#00f'].map((c, i) => (
                  <div key={i} className="w-3.5 h-3 border border-gray-400" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>

            {/* DOS / Code Snippet Box */}
            <div className="bg-[#000080] border-2 border-[#808080] p-2.5 text-white font-mono text-[11px] leading-tight select-text shadow-[inset_1px_1px_0px_#000]">
              <div className="text-yellow-300 font-bold mb-1">&gt; const developer = &#123;</div>
              <div className="pl-3 space-y-0.5 text-gray-200">
                <div>code: <span className="text-cyan-300">{t.landing.hero.codeSnippet.code}</span>,</div>
                <div>builds: <span className="text-cyan-300">{t.landing.hero.codeSnippet.builds}</span>,</div>
                <div>deploy: <span className="text-cyan-300">{t.landing.hero.codeSnippet.deploy}</span>,</div>
                <div>passion: <span className="text-cyan-300">{t.landing.hero.codeSnippet.passion}</span></div>
              </div>
              <div className="text-yellow-300 font-bold mt-1">&#125;;</div>
            </div>
          </div>
        </section>

        {/* ================= SKILLS TICKER / BAR ================= */}
        <section id="skills" className="window bg-[#c0c0c0] p-1 flex flex-col sm:flex-row items-stretch">
          {/* Left Navy Blue Label Box */}
          <div className="bg-[#000080] text-white font-bold uppercase px-4 py-2 flex items-center gap-1.5 shrink-0 border border-[#808080] text-xs">
            <Win98Icon name="folder" size={15} />
            <span>{t.landing.skills.sectionTitle}</span>
          </div>

          {/* Horizontal Tech Badges */}
          <div className="flex-1 p-2 flex flex-wrap items-center justify-around gap-2 bg-white border border-t-[#808080] border-l-[#808080] border-b-white border-r-white shadow-[inset_1px_1px_0px_#000]">
            {[
              { name: 'React', icon: 'about' },
              { name: 'TypeScript', icon: 'doc' },
              { name: 'Node.js', icon: 'restart' },
              { name: 'Tailwind CSS', icon: 'paint' },
              { name: 'PostgreSQL', icon: 'explorer' },
              { name: 'Git & GitHub', icon: 'folder' },
            ].map((skill, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 px-2 py-1 bg-[#dfdfdf] border border-t-white border-l-white border-b-[#808080] border-r-[#808080] cursor-default hover:bg-white"
              >
                <Win98Icon name={skill.icon} size={16} />
                <span className="font-bold text-xs text-black">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= MIDDLE GRID: FEATURED PROJECTS & CERTIFICATIONS ================= */}
        <section id="projects" className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
          {/* Left (2/3 width) - FEATURED PROJECTS */}
          <div className="lg:col-span-8 window bg-[#c0c0c0] p-1 flex flex-col justify-between space-y-1.5">
            <div className="title-bar">
              <div className="title-bar-text flex items-center gap-1.5">
                <Win98Icon name="projects" size={13} />
                <span>{t.landing.featuredProjects.sectionTitle}</span>
              </div>
              <div className="title-bar-controls flex items-center gap-1">
                <button
                  onClick={handlePrevProject}
                  className="px-1 text-[10px] font-bold bg-[#c0c0c0] active:bg-[#dfdfdf]"
                >
                  &lt;
                </button>
                <button
                  onClick={handleNextProject}
                  className="px-1 text-[10px] font-bold bg-[#c0c0c0] active:bg-[#dfdfdf]"
                >
                  &gt;
                </button>
              </div>
            </div>

            {/* Sunken Preview Box */}
            <div
              className="border-2 border-[#808080] p-6 flex items-center justify-center shadow-[inset_1px_1px_0px_#000]"
              style={{ backgroundColor: activeProject.color }}
            >
              <div className="bg-white border-2 border-black p-4 text-center shadow-md max-w-xs w-full">
                <div className="text-3xl mb-1">{activeProject.icon}</div>
                <div className="font-bold text-lg uppercase text-black">
                  {activeProject.title}
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="bg-white p-3 border border-[#808080] space-y-2 select-text shadow-[inset_1px_1px_0px_#000]">
              <div className="flex justify-between items-center border-b pb-1">
                <h3 className="text-sm font-bold uppercase text-[#000080]">
                  {activeProject.title}
                </h3>
                <span className="text-[10px] font-mono text-gray-600 bg-gray-100 px-1 border border-gray-300">
                  {t.landing.featuredProjects.activeBadge}
                </span>
              </div>

              <p className="text-xs text-gray-800">
                {activeProject.subtitle}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 bg-[#dfdfdf] border border-[#808080] text-[10px] font-mono font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* View Details Button */}
              <div className="pt-2 flex justify-between items-center">
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-[#c0c0c0] hover:bg-[#dfdfdf] text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold"
                >
                  <span>{t.landing.featuredProjects.viewDetails}</span>
                  <span>→</span>
                </a>

                {/* Carousel Dots */}
                <div className="flex items-center gap-1.5">
                  {projects.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        soundEngine.playClick();
                        setCurrentProjectIndex(idx);
                      }}
                      className={`w-2.5 h-2.5 border border-black ${currentProjectIndex === idx ? 'bg-[#000080]' : 'bg-white'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right (1/3 width) - CERTIFICATIONS (Windows 98 Card) */}
          <div
            id="certifications"
            className="lg:col-span-4 window bg-[#c0c0c0] p-1 flex flex-col justify-between space-y-1.5"
          >
            <div className="title-bar">
              <div className="title-bar-text flex items-center gap-1.5">
                <Win98Icon name="doc" size={13} />
                <span>{t.landing.certifications.sectionTitle}</span>
              </div>
            </div>

            {/* 3 Stacked Sunken Cards */}
            <div className="bg-white p-2 border border-[#808080] space-y-2 flex-1 shadow-[inset_1px_1px_0px_#000]">
              {t.landing.certifications.items.map((cert, i) => (
                <div
                  key={i}
                  className="bg-[#dfdfdf] border border-t-white border-l-white border-b-[#808080] border-r-[#808080] p-2.5 hover:bg-white transition-colors"
                >
                  <div className="font-bold text-xs text-[#000080] uppercase">{cert.title}</div>
                  <div className="text-[11px] text-gray-700 font-mono mt-0.5">{cert.desc}</div>
                </div>
              ))}
            </div>

            {/* Bottom Button */}
            <button
              onClick={switchToOS}
              className="w-full py-1.5 bg-[#c0c0c0] hover:bg-[#dfdfdf] text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase text-center flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>{t.landing.certifications.viewAll}</span>
              <span>→</span>
            </button>
          </div>
        </section>

        {/* ================= BOTTOM GRID: EXPERIENCE & CONTACT CTA ================= */}
        <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
          {/* Left: Experience Timeline (Windows 98 Log Window) */}
          <div className="lg:col-span-8 window bg-[#c0c0c0] p-1 flex flex-col justify-between space-y-1.5">
            <div className="title-bar">
              <div className="title-bar-text flex items-center gap-1.5">
                <Win98Icon name="folder" size={13} />
                <span>{t.landing.experience.sectionTitle}</span>
              </div>
            </div>

            <div className="bg-white p-4 border border-[#808080] flex-1 shadow-[inset_1px_1px_0px_#000] select-text">
              <div className="space-y-4 relative border-l-2 border-[#808080] ml-2 pl-3">
                {t.landing.experience.experiences.map((exp, idx) => (
                  <div key={idx} className="relative">
                    {/* Timeline Bullet */}
                    <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 bg-[#000080] border border-white" />

                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <h3 className="font-bold text-xs text-black">
                        {exp.title} • <span className="text-[#000080]">{exp.company}</span>
                      </h3>
                      <span className="text-[10px] font-mono bg-[#dfdfdf] px-1 border border-[#808080]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 leading-tight mt-1">
                      {exp.description[0]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 mt-3 border-t border-dashed border-gray-300">
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1 bg-[#c0c0c0] hover:bg-[#dfdfdf] text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase cursor-pointer"
                >
                  {t.landing.experience.viewFullResume}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Contact CTA Box with Clippy */}
          <div
            id="contact"
            className="lg:col-span-4 window bg-[#c0c0c0] p-1 flex flex-col justify-between space-y-1.5"
          >
            <div className="title-bar">
              <div className="title-bar-text flex items-center gap-1.5">
                <Win98Icon name="contact" size={13} />
                <span>{t.landing.contactSection.sectionTitle}</span>
              </div>
            </div>

            <div className="bg-[#000080] p-4 text-white border border-[#808080] flex-1 flex flex-col justify-between space-y-4 shadow-[inset_1px_1px_0px_#000] relative overflow-hidden">
              <div className="space-y-2">
                <h2 className="text-xl font-bold uppercase text-white tracking-tight leading-tight whitespace-pre-line">
                  {t.landing.contactSection.headline}
                </h2>
                <p className="text-xs text-gray-200">
                  {t.landing.contactSection.subtitle}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleCopyEmail}
                  className="w-full py-2 bg-[#c0c0c0] hover:bg-white text-black border border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white text-xs font-bold uppercase cursor-pointer shadow-sm"
                >
                  {t.landing.contactSection.ctaButton}
                </button>

                {copied && (
                  <div className="p-1 bg-[#ffffcc] border border-[#808080] text-[11px] font-bold text-green-900 text-center">
                    {t.common.copied}
                  </div>
                )}
              </div>

              {/* Clippy Icon in Corner */}
              <div className="absolute -bottom-2 -right-2 text-4xl opacity-70 pointer-events-none">
                📎
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOOTER / STATUS BAR ================= */}
        <footer className="status-bar text-[11px] text-gray-800 select-none">
          <div className="status-bar-field flex items-center gap-1">
            <Win98Icon name="about" size={12} />
            <span>{t.common.ready}</span>
          </div>

          <div className="status-bar-field flex items-center justify-center">
            <span>© 2026 Dennis Fuentes. {t.common.allRightsReserved}</span>
          </div>

          <div className="status-bar-field flex items-center justify-end gap-2">
            <button
              onClick={switchToOS}
              className="text-[#000080] font-bold underline hover:text-blue-800 cursor-pointer"
            >
              {t.common.openOsMode}
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
};

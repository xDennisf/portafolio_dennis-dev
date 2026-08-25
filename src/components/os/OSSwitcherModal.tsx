import React from 'react';
import { useOSTheme, OS_LIST, type OSType } from '../../context/OSThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { MacOSIcon } from '../ui/MacOSIcon';
import { Win11Icon } from '../ui/Win11Icon';
import { Win98Icon } from '../ui/Win98Icon';
import { Check, X, Monitor } from 'lucide-react';

export const OSSwitcherModal: React.FC = () => {
  const { activeOS, switchOS, isOSSwitcherOpen, closeOSSwitcher } = useOSTheme();
  const { language } = useLanguage();
  const isEs = language === 'es';

  if (!isOSSwitcherOpen) return null;

  const handleSelectOS = (osId: OSType) => {
    switchOS(osId);
  };

  const renderOSCardIcon = (osId: OSType) => {
    switch (osId) {
      case 'win11':
        return <Win11Icon name="start" size={32} />;
      case 'macos':
        return <MacOSIcon name="finder" size={34} />;
      case 'win98':
        return <Win98Icon name="logo" size={30} />;
      case 'ubuntu':
        return <span className="text-2xl sm:text-3xl">🐧</span>;
      default:
        return <span className="text-2xl sm:text-3xl">💻</span>;
    }
  };

  // 1. MACOS NATIVE MODAL VIEW
  if (activeOS === 'macos') {
    return (
      <div
        onClick={closeOSSwitcher}
        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn select-none font-sans"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[90dvh] bg-white/95 dark:bg-[#1e1e1e]/95 backdrop-blur-3xl border border-black/15 dark:border-white/15 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] flex flex-col p-4 sm:p-5 animate-scaleUp overflow-hidden text-slate-800 dark:text-slate-100"
        >
          {/* macOS Window Header */}
          <div className="shrink-0 flex items-center justify-between pb-2.5 mb-2.5 border-b border-black/10 dark:border-white/10 relative">
            {/* Traffic Lights */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeOSSwitcher();
                }}
                className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#e0443e] hover:opacity-80 cursor-pointer flex items-center justify-center text-[9px] font-bold text-transparent hover:text-black/70"
                title="Cerrar"
              >
                ✕
              </button>
              <span className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#1aab29]" />
            </div>

            {/* Centered Title */}
            <div className="text-center font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center justify-center gap-1.5">
              <Monitor size={14} className="text-blue-500" />
              <span>{isEs ? 'Selector de Sistema Operativo' : 'OS Switcher'}</span>
            </div>

            <div className="w-12" />
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-3">
            <p className="text-xs text-slate-600 dark:text-slate-400 px-1 leading-relaxed">
              {isEs
                ? 'Elige tu entorno de sistema operativo preferido. Cambiará el diseño de ventanas, dock/barra de tareas y sonidos:'
                : 'Choose your preferred operating system environment. Changes window designs, dock/taskbar, and sound effects:'}
            </p>

            {/* OS Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {OS_LIST.map((os) => {
                const isActive = activeOS === os.id;
                return (
                  <div
                    key={os.id}
                    onClick={() => handleSelectOS(os.id)}
                    className={`p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between relative ${
                      isActive
                        ? 'bg-blue-500/10 dark:bg-blue-500/15 border-blue-500 shadow-md ring-2 ring-blue-500/30'
                        : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border-black/10 dark:border-white/10'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                        <Check size={11} />
                        <span>{isEs ? 'ACTIVO' : 'ACTIVE'}</span>
                      </div>
                    )}

                    <div className="flex items-start gap-2.5">
                      <div className="shrink-0 flex items-center justify-center">
                        {renderOSCardIcon(os.id)}
                      </div>
                      <div>
                        <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                          {os.name}
                        </h3>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 font-mono">
                          v{os.version} • {os.codename}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {os.description}
                    </p>

                    <div className="mt-3 pt-2 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: os.accentColor }}
                      >
                        ● {os.name.split(' ')[0]} Engine
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectOS(os.id);
                        }}
                        className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {isActive ? (isEs ? 'En uso' : 'In use') : (isEs ? 'Seleccionar' : 'Switch')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 pt-3 mt-2 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="truncate pr-2">{isEs ? 'Cambia de SO en cualquier momento.' : 'Switch OS anytime.'}</span>
            <button
              onClick={() => {
                soundEngine.playClick();
                closeOSSwitcher();
              }}
              className="px-4 py-1.5 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-slate-800 dark:text-slate-200 font-bold cursor-pointer transition-colors shrink-0"
            >
              {isEs ? 'Cerrar' : 'Done'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. WINDOWS 11 / FLUENT MODAL VIEW
  if (activeOS === 'win11') {
    return (
      <div
        onClick={closeOSSwitcher}
        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn select-none font-sans"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[90dvh] bg-white/95 dark:bg-[#202020]/95 backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col p-3.5 sm:p-4 animate-scaleUp overflow-hidden text-slate-800 dark:text-slate-100"
        >
          {/* Windows 11 Titlebar */}
          <div className="shrink-0 flex items-center justify-between pb-2 mb-2 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              <Win11Icon name="start" size={16} />
              <span>{isEs ? 'Configuración — Selector de Sistema Operativo' : 'Settings — OS Switcher'}</span>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                closeOSSwitcher();
              }}
              className="w-8 h-7 rounded hover:bg-[#e81123] hover:text-white flex items-center justify-center transition-colors cursor-pointer text-xs"
            >
              ✕
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-2.5">
            <p className="text-xs text-slate-600 dark:text-slate-400 px-1">
              {isEs
                ? 'Elige tu entorno de sistema operativo preferido:'
                : 'Choose your preferred operating system environment:'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {OS_LIST.map((os) => {
                const isActive = activeOS === os.id;
                return (
                  <div
                    key={os.id}
                    onClick={() => handleSelectOS(os.id)}
                    className={`p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? 'bg-blue-500/10 border-blue-500 shadow-sm ring-1 ring-blue-500/30'
                        : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border-black/5 dark:border-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="shrink-0 flex items-center justify-center">
                        {renderOSCardIcon(os.id)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white">
                          {os.name}
                        </h3>
                        <span className="text-[10px] text-gray-500 font-mono">
                          v{os.version} • {os.codename}
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {os.description}
                    </p>
                    <div className="mt-3 pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-bold" style={{ color: os.accentColor }}>
                        ● {os.name.split(' ')[0]}
                      </span>
                      <button
                        type="button"
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          isActive ? 'bg-blue-600 text-white' : 'bg-black/5 dark:bg-white/10 hover:bg-black/10'
                        }`}
                      >
                        {isActive ? (isEs ? 'En uso' : 'In use') : (isEs ? 'Cambiar' : 'Switch')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 pt-2.5 mt-2 border-t border-black/10 dark:border-white/10 flex items-center justify-end">
            <button
              onClick={() => {
                soundEngine.playClick();
                closeOSSwitcher();
              }}
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs cursor-pointer"
            >
              {isEs ? 'Cerrar' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. UBUNTU LINUX NATIVE MODAL VIEW
  if (activeOS === 'ubuntu') {
    return (
      <div
        onClick={closeOSSwitcher}
        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn select-none font-sans"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[90dvh] bg-[#383838] text-white border border-[#282828] rounded-xl shadow-2xl flex flex-col p-3.5 sm:p-4 animate-scaleUp overflow-hidden"
        >
          <div className="shrink-0 flex items-center justify-between pb-2 mb-2 border-b border-white/10">
            <span className="font-bold text-xs sm:text-sm text-orange-400 flex items-center gap-1.5">
              <span>🐧</span>
              <span>{isEs ? 'Selector de Sistema Operativo' : 'OS Switcher'}</span>
            </span>
            <button
              onClick={() => {
                soundEngine.playClick();
                closeOSSwitcher();
              }}
              className="w-6 h-6 rounded-full bg-white/10 hover:bg-[#e95420] text-white flex items-center justify-center text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {OS_LIST.map((os) => {
                const isActive = activeOS === os.id;
                return (
                  <div
                    key={os.id}
                    onClick={() => handleSelectOS(os.id)}
                    className={`p-3 rounded-lg border cursor-pointer flex flex-col justify-between ${
                      isActive ? 'bg-[#e95420]/20 border-[#e95420]' : 'bg-[#2c2c2c] hover:bg-[#323232] border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="shrink-0 flex items-center justify-center">
                        {renderOSCardIcon(os.id)}
                      </div>
                      <div>
                        <h3 className="font-bold text-xs sm:text-sm">{os.name}</h3>
                        <span className="text-[10px] text-gray-400 font-mono">v{os.version}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-300 mt-2 leading-relaxed">{os.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. WINDOWS 98 RETRO MODAL VIEW (DEFAULT)
  return (
    <div
      onClick={closeOSSwitcher}
      className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90dvh] bg-[#c0c0c0] dark:bg-[#1e293b] window shadow-[0_20px_50px_rgba(0,0,0,0.7)] border-2 border-t-white border-l-white border-b-black border-r-black flex flex-col p-1.5 animate-scaleUp overflow-hidden"
      >
        {/* Title Bar */}
        <div className="shrink-0 title-bar flex items-center justify-between px-2 py-1 mb-1.5 bg-gradient-to-r from-[#000080] via-[#1084d0] to-[#000080] dark:from-[#1e1b4b] dark:via-[#2563eb] dark:to-[#1e1b4b] text-white">
          <div className="flex items-center gap-2 font-bold text-xs sm:text-[13px]">
            <Monitor size={14} />
            <span>{isEs ? 'Selector de Sistema Operativo' : 'Operating System Switcher'}</span>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              closeOSSwitcher();
            }}
            className="w-4 h-4 bg-[#c0c0c0] dark:bg-[#334155] border border-t-white border-l-white border-b-black border-r-black flex items-center justify-center cursor-pointer text-black dark:text-white hover:bg-red-600 hover:text-white"
          >
            <X size={11} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-1.5 space-y-2">
          {/* Modal Description */}
          <div className="px-1 text-xs text-gray-800 dark:text-gray-200">
            <p className="font-semibold leading-relaxed">
              {isEs
                ? 'Elige tu entorno de sistema operativo preferido. Cambiará el diseño de ventanas, barra de tareas, animaciones y efectos de sonido:'
                : 'Choose your preferred operating system environment. Changes window designs, taskbar/dock, animations, and sound effects:'}
            </p>
          </div>

          {/* OS Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
            {OS_LIST.map((os) => {
              const isActive = activeOS === os.id;
              return (
                <div
                  key={os.id}
                  onClick={() => handleSelectOS(os.id)}
                  className={`p-2.5 sm:p-3 border-2 cursor-pointer transition-all duration-150 flex flex-col justify-between rounded relative select-none ${
                    isActive
                      ? 'bg-white dark:bg-[#0f172a] border-[#000080] dark:border-[#38bdf8] shadow-[inset_0_0_0_2px_#38bdf8]'
                      : 'bg-[#dfdfdf] hover:bg-white dark:bg-[#334155] dark:hover:bg-[#475569] border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-black active:border-l-black active:border-b-white active:border-r-white'
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                      <Check size={10} />
                      <span>{isEs ? 'ACTIVO' : 'ACTIVE'}</span>
                    </div>
                  )}

                  <div className="flex items-start gap-2">
                    <div className="shrink-0 flex items-center justify-center p-1 bg-white/70 dark:bg-black/40 rounded border border-gray-400">
                      {renderOSCardIcon(os.id)}
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-black dark:text-white flex items-center gap-1.5">
                        {os.name}
                      </h3>
                      <span className="text-[10px] font-mono text-gray-600 dark:text-gray-400">
                        v{os.version} • {os.codename}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-700 dark:text-gray-300 mt-1.5 leading-tight">
                    {os.description}
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-gray-300 dark:border-gray-600 flex items-center justify-between">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: os.accentColor }}
                    >
                      ● {os.name.split(' ')[0]} Engine
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectOS(os.id);
                      }}
                      className={`px-2.5 py-1 text-xs font-bold border cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white border-blue-700'
                          : 'bg-[#c0c0c0] dark:bg-[#1e293b] text-black dark:text-white border-t-white border-l-white border-b-black border-r-black hover:bg-white dark:hover:bg-[#334155]'
                      }`}
                    >
                      {isActive ? (isEs ? 'En uso' : 'In use') : (isEs ? 'Seleccionar' : 'Switch')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer / Info */}
        <div className="shrink-0 p-2 border-t border-gray-400 dark:border-gray-700 flex items-center justify-between text-[11px] text-gray-600 dark:text-gray-400">
          <span className="truncate pr-2">{isEs ? 'Consejo: Puedes cambiar de OS en cualquier momento.' : 'Tip: You can switch OS anytime.'}</span>
          <button
            onClick={() => {
              soundEngine.playClick();
              closeOSSwitcher();
            }}
            className="px-4 py-1 bg-[#c0c0c0] dark:bg-[#334155] border border-t-white border-l-white border-b-black border-r-black text-black dark:text-white font-bold cursor-pointer hover:bg-white shrink-0"
          >
            {isEs ? 'Cerrar' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OSSwitcherModal;

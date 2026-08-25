import React, { useState } from 'react';
import { useOS } from '../../../context/OSContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useOSTheme } from '../../../context/OSThemeContext';
import { soundEngine } from '../../../hooks/useSoundEffects';
import { MacOSIcon } from '../../ui/MacOSIcon';
import { Search } from 'lucide-react';

interface MacOSLaunchpadProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MacOSLaunchpad: React.FC<MacOSLaunchpadProps> = ({ isOpen, onClose }) => {
  const { openWindow, switchToLanding } = useOS();
  const { language } = useLanguage();
  const { openOSSwitcher } = useOSTheme();
  const [query, setQuery] = useState('');

  const isEs = language === 'es';

  if (!isOpen) return null;

  const apps = [
    {
      id: 'about',
      name: isEs ? 'Notas' : 'Notes',
      icon: 'notes',
      action: () => openWindow('about'),
    },
    {
      id: 'projects',
      name: isEs ? 'Safari' : 'Safari',
      icon: 'safari',
      action: () => openWindow('projects'),
    },
    {
      id: 'paint',
      name: isEs ? 'Lienzo' : 'Canvas Paint',
      icon: 'paint',
      action: () => openWindow('paint'),
    },
    {
      id: 'contact',
      name: isEs ? 'Mensajes' : 'Messages',
      icon: 'messages',
      action: () => openWindow('contact'),
    },
    {
      id: 'landing',
      name: isEs ? 'Finder' : 'Finder',
      icon: 'finder',
      action: () => switchToLanding(),
    },
    {
      id: 'switcher',
      name: isEs ? 'Ajustes' : 'System Settings',
      icon: 'settings',
      action: () => openOSSwitcher(),
    },
  ];

  const filteredApps = apps.filter((app) =>
    app.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-3xl flex flex-col items-center justify-center p-6 animate-fadeIn select-none"
    >
      {/* Search Input */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm relative mb-12"
      >
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" size={16} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isEs ? 'Buscar en Launchpad...' : 'Search in Launchpad...'}
          className="w-full pl-10 pr-4 py-2 rounded-full bg-white/15 border border-white/20 text-white placeholder:text-white/40 text-xs outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-md"
          autoFocus
        />
      </div>

      {/* Grid of Launchpad Apps */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 max-w-4xl w-full justify-items-center"
      >
        {filteredApps.map((app) => (
          <button
            key={app.id}
            onClick={() => {
              soundEngine.playWindowOpen();
              onClose();
              app.action();
            }}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="group-hover:scale-110 active:scale-95 transition-all duration-200">
              <MacOSIcon name={app.icon} size={64} className="sm:w-[76px] sm:h-[76px]" />
            </div>
            <span className="text-white text-xs font-medium tracking-tight text-center drop-shadow-md group-hover:text-blue-300 transition-colors max-w-[100px] truncate">
              {app.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MacOSLaunchpad;

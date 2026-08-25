import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEngine } from '../hooks/useSoundEffects';

export type OSType = 'win98' | 'win11' | 'macos' | 'ubuntu';

export interface OSInfo {
  id: OSType;
  name: string;
  codename: string;
  version: string;
  icon: string;
  description: string;
  accentColor: string;
}

export const OS_LIST: OSInfo[] = [
  {
    id: 'win98',
    name: 'Windows 98',
    codename: 'Memphis',
    version: '4.10.1998',
    icon: '🪟',
    description: 'Biselado 3D retro clásico, barra de tareas fija y estética vintage auténtica.',
    accentColor: '#000080',
  },
  {
    id: 'win11',
    name: 'Windows 11',
    codename: 'Sun Valley',
    version: '24H2',
    icon: '💻',
    description: 'Diseño Fluent moderno, esquinas redondeadas, efecto Mica y barra centrada.',
    accentColor: '#0067c0',
  },
  {
    id: 'macos',
    name: 'macOS Sequoia',
    codename: 'Sequoia',
    version: '15.3',
    icon: '🍎',
    description: 'Barra superior global, Dock flotante con ampliación y semáforos a la izquierda.',
    accentColor: '#007aff',
  },
  {
    id: 'ubuntu',
    name: 'Ubuntu Linux',
    codename: 'Noble Numbat',
    version: '24.04 LTS',
    icon: '🐧',
    description: 'Entorno GNOME moderno, Yaru theme, barra superior y dock lateral izquierdo.',
    accentColor: '#e95420',
  },
];

interface OSThemeContextType {
  activeOS: OSType;
  switchOS: (newOS: OSType) => void;
  isTransitioning: boolean;
  isOSSwitcherOpen: boolean;
  openOSSwitcher: () => void;
  closeOSSwitcher: () => void;
  toggleOSSwitcher: () => void;
  currentOSInfo: OSInfo;
}

const OSThemeContext = createContext<OSThemeContextType | undefined>(undefined);

export const OSThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeOS, setActiveOSState] = useState<OSType>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_active_os') as OSType;
      if (saved && (saved === 'win98' || saved === 'win11' || saved === 'macos' || saved === 'ubuntu')) {
        return saved;
      }
    }
    return 'win98';
  });

  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [isOSSwitcherOpen, setIsOSSwitcherOpen] = useState<boolean>(false);

  const switchOS = (newOS: OSType) => {
    if (newOS === activeOS) return;
    
    setIsTransitioning(true);
    setIsOSSwitcherOpen(false);

    // Play startup sound of the new OS
    soundEngine.playStartupForOS(newOS);

    setTimeout(() => {
      setActiveOSState(newOS);
      if (typeof window !== 'undefined') {
        localStorage.setItem('portfolio_active_os', newOS);
      }
      setTimeout(() => {
        setIsTransitioning(false);
      }, 400);
    }, 300);
  };

  const openOSSwitcher = () => {
    soundEngine.playDing();
    setIsOSSwitcherOpen(true);
  };

  const closeOSSwitcher = () => {
    setIsOSSwitcherOpen(false);
  };

  const toggleOSSwitcher = () => {
    soundEngine.playDing();
    setIsOSSwitcherOpen((prev) => !prev);
  };

  const currentOSInfo = OS_LIST.find((os) => os.id === activeOS) || OS_LIST[0];

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      // Remove all OS classes
      root.classList.remove('os-win98', 'os-win11', 'os-macos', 'os-ubuntu');
      // Add current OS class
      root.classList.add(`os-${activeOS}`);
    }
  }, [activeOS]);

  return (
    <OSThemeContext.Provider
      value={{
        activeOS,
        switchOS,
        isTransitioning,
        isOSSwitcherOpen,
        openOSSwitcher,
        closeOSSwitcher,
        toggleOSSwitcher,
        currentOSInfo,
      }}
    >
      {children}
    </OSThemeContext.Provider>
  );
};

export const useOSTheme = (): OSThemeContextType => {
  const context = useContext(OSThemeContext);
  if (!context) {
    throw new Error('useOSTheme must be used within an OSThemeProvider');
  }
  return context;
};

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { WindowId, WindowState, WindowPosition, WindowSize, ViewMode } from '../types/os';
import { APPS_REGISTRY } from '../config/appsRegistry';
import { soundEngine } from '../hooks/useSoundEffects';

interface OSContextType {
  viewMode: ViewMode;
  windows: Record<WindowId, WindowState>;
  activeWindowId: WindowId | null;
  isStartMenuOpen: boolean;
  isMuted: boolean;
  isMobile: boolean;
  switchToOS: () => void;
  switchToLanding: () => void;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  maximizeWindow: (id: WindowId) => void;
  bringToFront: (id: WindowId) => void;
  updateWindowPosition: (id: WindowId, position: WindowPosition) => void;
  updateWindowSize: (id: WindowId, size: WindowSize) => void;
  toggleStartMenu: () => void;
  closeStartMenu: () => void;
  toggleMute: () => void;
}

const OSContext = createContext<OSContextType | undefined>(undefined);

export const OSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  const [, setHighestZIndex] = useState<number>(100);
  const [activeWindowId, setActiveWindowId] = useState<WindowId | null>('about');
  const [isStartMenuOpen, setIsStartMenuOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Initialize windows from registry
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(() => {
    const initial: Record<string, WindowState> = {};
    let initialZ = 10;

    Object.entries(APPS_REGISTRY).forEach(([key, app]) => {
      const id = key as WindowId;
      initial[id] = {
        id,
        title: app.title,
        iconName: app.iconName,
        isOpen: app.initialOpen ?? false,
        isMinimized: false,
        isMaximized: false,
        zIndex: initialZ++,
        position: { ...app.defaultPosition },
        size: { ...app.defaultSize },
        minWidth: app.minWidth,
        minHeight: app.minHeight,
        defaultPosition: { ...app.defaultPosition },
        defaultSize: { ...app.defaultSize },
      };
    });

    return initial as Record<WindowId, WindowState>;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const switchToOS = useCallback(() => {
    soundEngine.playStartup();
    setViewMode('os');
  }, []);

  const switchToLanding = useCallback(() => {
    soundEngine.playClick();
    setViewMode('landing');
  }, []);

  const bringToFront = useCallback((id: WindowId) => {
    setHighestZIndex((prev) => {
      const nextZ = prev + 1;
      setWindows((curr) => ({
        ...curr,
        [id]: {
          ...curr[id],
          zIndex: nextZ,
          isMinimized: false,
        },
      }));
      return nextZ;
    });
    setActiveWindowId(id);
    setIsStartMenuOpen(false);
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    soundEngine.playWindowOpen();
    setHighestZIndex((prev) => {
      const nextZ = prev + 1;
      setWindows((curr) => ({
        ...curr,
        [id]: {
          ...curr[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
      return nextZ;
    });
    setActiveWindowId(id);
    setIsStartMenuOpen(false);
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    soundEngine.playWindowClose();
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isOpen: false,
        isMinimized: false,
      },
    }));
    setActiveWindowId((prevActive) => (prevActive === id ? null : prevActive));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    soundEngine.playClick();
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMinimized: true,
      },
    }));
    setActiveWindowId((prevActive) => (prevActive === id ? null : prevActive));
  }, []);

  const maximizeWindow = useCallback((id: WindowId) => {
    soundEngine.playClick();
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMaximized: !curr[id].isMaximized,
      },
    }));
    bringToFront(id);
  }, [bringToFront]);

  const updateWindowPosition = useCallback((id: WindowId, position: WindowPosition) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        position,
      },
    }));
  }, []);

  const updateWindowSize = useCallback((id: WindowId, size: WindowSize) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        size,
      },
    }));
  }, []);

  const toggleStartMenu = useCallback(() => {
    soundEngine.playClick();
    setIsStartMenuOpen((prev) => !prev);
  }, []);

  const closeStartMenu = useCallback(() => {
    setIsStartMenuOpen(false);
  }, []);

  const toggleMute = useCallback(() => {
    soundEngine.playClick();
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  return (
    <OSContext.Provider
      value={{
        viewMode,
        windows,
        activeWindowId,
        isStartMenuOpen,
        isMuted,
        isMobile,
        switchToOS,
        switchToLanding,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        bringToFront,
        updateWindowPosition,
        updateWindowSize,
        toggleStartMenu,
        closeStartMenu,
        toggleMute,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = (): OSContextType => {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
};

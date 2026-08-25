import React, { useEffect } from 'react';
import { OSProvider, useOS } from './context/OSContext';
import { LanguageProvider } from './context/LanguageContext';
import { Desktop } from './components/os/Desktop';
import { Taskbar } from './components/os/Taskbar';
import { StartMenu } from './components/os/StartMenu';
import { LandingPage } from './components/landing/LandingPage';
import { soundEngine } from './hooks/useSoundEffects';

const AppContent: React.FC = () => {
  const { viewMode } = useOS();

  useEffect(() => {
    const handleFirstClick = () => {
      soundEngine.playClick();
      window.removeEventListener('click', handleFirstClick);
    };
    window.addEventListener('click', handleFirstClick, { once: true });
    return () => window.removeEventListener('click', handleFirstClick);
  }, []);

  useEffect(() => {
    if (viewMode === 'os') {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overscrollBehavior = 'none';
      document.documentElement.style.overscrollBehavior = 'none';
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
      document.body.style.overscrollBehavior = 'auto';
      document.documentElement.style.overscrollBehavior = 'auto';
    }
  }, [viewMode]);

  if (viewMode === 'landing') {
    return <LandingPage />;
  }

  // Full Screen OS Mode (Windows 98 Desktop)
  return (
    <div
      className="fixed inset-0 w-screen h-screen overflow-hidden font-sans bg-[#008080] select-none"
      style={{ touchAction: 'none', overscrollBehavior: 'none' }}
    >
      <Desktop />
      <StartMenu />
      <Taskbar />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <OSProvider>
        <AppContent />
      </OSProvider>
    </LanguageProvider>
  );
}

export default App;

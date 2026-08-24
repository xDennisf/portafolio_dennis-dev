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

  if (viewMode === 'landing') {
    return <LandingPage />;
  }

  // Full Screen OS Mode (Windows 98 Desktop)
  return (
    <div className="relative w-screen h-screen overflow-hidden font-sans bg-[#008080]">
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

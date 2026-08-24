import React from 'react';
import { useOS } from '../../context/OSContext';
import { Window } from './Window';
import { AboutApp } from '../../apps/about/AboutApp';
import { PaintApp } from '../../apps/paint/PaintApp';
import { ProjectsApp } from '../../apps/projects/ProjectsApp';
import { ContactApp } from '../../apps/contact/ContactApp';
import { ClippyWidget } from '../../apps/clippy/ClippyWidget';

export const WindowManager: React.FC = () => {
  const { windows } = useOS();

  const renderAppContent = (id: string) => {
    switch (id) {
      case 'about':
        return <AboutApp />;
      case 'paint':
        return <PaintApp />;
      case 'projects':
        return <ProjectsApp />;
      case 'contact':
        return <ContactApp />;
      case 'clippy':
        return <ClippyWidget />;
      default:
        return <div>Aplicación no encontrada</div>;
    }
  };

  return (
    <>
      {Object.values(windows).map((win) => (
        <Window key={win.id} window={win}>
          {renderAppContent(win.id)}
        </Window>
      ))}
    </>
  );
};

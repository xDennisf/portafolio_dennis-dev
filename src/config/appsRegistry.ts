import type { AppDefinition, DesktopIconData } from '../types/os';

export const APPS_REGISTRY: Record<string, AppDefinition> = {
  about: {
    id: 'about',
    title: 'Sobre mí',
    iconName: 'about',
    defaultPosition: { x: 40, y: 50 },
    defaultSize: { width: 760, height: 530 },
    minWidth: 360,
    minHeight: 360,
    initialOpen: false,
  },
  paint: {
    id: 'paint',
    title: 'Dennis Fuentes - Paint',
    iconName: 'paint',
    defaultPosition: { x: 500, y: 40 },
    defaultSize: { width: 780, height: 570 },
    minWidth: 440,
    minHeight: 380,
    initialOpen: false,
  },
  projects: {
    id: 'projects',
    title: 'Proyectos & Experiencias',
    iconName: 'projects',
    defaultPosition: { x: 120, y: 80 },
    defaultSize: { width: 880, height: 560 },
    minWidth: 400,
    minHeight: 360,
    initialOpen: false,
  },
  contact: {
    id: 'contact',
    title: 'Contacto',
    iconName: 'contact',
    defaultPosition: { x: 80, y: 60 },
    defaultSize: { width: 560, height: 520 },
    minWidth: 360,
    minHeight: 380,
    initialOpen: false,
  },
  clippy: {
    id: 'clippy',
    title: '¡Contáctame!',
    iconName: 'clippy',
    defaultPosition: { x: 45, y: 620 },
    defaultSize: { width: 320, height: 260 },
    minWidth: 240,
    minHeight: 200,
    initialOpen: false,
  },
};

export const DESKTOP_ICONS: DesktopIconData[] = [
  {
    id: 'icon-landing',
    title: 'Vista Landing\n(One-Page)',
    iconName: 'explorer',
    action: 'open_landing',
  },
  {
    id: 'icon-about',
    title: 'Sobre mí\n(Bio)',
    iconName: 'about',
    windowId: 'about',
  },
  {
    id: 'icon-projects',
    title: 'Proyectos &\nExperiencia',
    iconName: 'projects',
    windowId: 'projects',
  },
  {
    id: 'icon-paint',
    title: 'MS Paint\n(Dibujo)',
    iconName: 'paint',
    windowId: 'paint',
  },
  {
    id: 'icon-contact',
    title: 'Contacto\n(Email)',
    iconName: 'contact',
    windowId: 'contact',
  },
];

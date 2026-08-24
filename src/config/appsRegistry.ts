import type { AppDefinition, DesktopIconData } from '../types/os';

export const APPS_REGISTRY: Record<string, AppDefinition> = {
  about: {
    id: 'about',
    title: 'Sobre mí',
    iconName: 'about',
    defaultPosition: { x: 30, y: 70 },
    defaultSize: { width: 500, height: 420 },
    minWidth: 340,
    minHeight: 280,
    initialOpen: true,
  },
  paint: {
    id: 'paint',
    title: 'Dennis Fuentes - Paint',
    iconName: 'paint',
    defaultPosition: { x: 560, y: 30 },
    defaultSize: { width: 520, height: 430 },
    minWidth: 360,
    minHeight: 300,
    initialOpen: true,
  },
  projects: {
    id: 'projects',
    title: 'Proyectos & Experiencias',
    iconName: 'projects',
    defaultPosition: { x: 350, y: 380 },
    defaultSize: { width: 750, height: 400 },
    minWidth: 360,
    minHeight: 260,
    initialOpen: true,
  },
  contact: {
    id: 'contact',
    title: 'Contacto',
    iconName: 'contact',
    defaultPosition: { x: 30, y: 510 },
    defaultSize: { width: 380, height: 240 },
    minWidth: 280,
    minHeight: 180,
    initialOpen: true,
  },
  clippy: {
    id: 'clippy',
    title: '¡Contáctame!',
    iconName: 'clippy',
    defaultPosition: { x: 45, y: 620 },
    defaultSize: { width: 250, height: 180 },
    minWidth: 180,
    minHeight: 140,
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
    id: 'icon-user',
    title: 'Dennis Fuentes\nFullstack',
    iconName: 'notepad',
    windowId: 'about',
  },
  {
    id: 'icon-portfolio',
    title: 'Proyectos',
    iconName: 'folder',
    windowId: 'projects',
  },
  {
    id: 'icon-paint',
    title: 'Paint',
    iconName: 'paint',
    windowId: 'paint',
  },
  {
    id: 'icon-contact',
    title: 'Contacto',
    iconName: 'contact',
    windowId: 'contact',
  },
];

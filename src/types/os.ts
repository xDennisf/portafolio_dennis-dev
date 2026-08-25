export type WindowId = 'about' | 'paint' | 'projects' | 'contact' | 'clippy';

export type ViewMode = 'landing' | 'os';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: WindowId;
  title: string;
  iconName: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  minWidth?: number;
  minHeight?: number;
  defaultPosition: WindowPosition;
  defaultSize: WindowSize;
}

export interface DesktopIconData {
  id: string;
  title: string;
  iconName: string;
  windowId?: WindowId;
  action?: 'open_landing' | 'open_window' | 'open_os_switcher';
}

export interface AppDefinition {
  id: WindowId;
  title: string;
  iconName: string;
  defaultPosition: WindowPosition;
  defaultSize: WindowSize;
  minWidth?: number;
  minHeight?: number;
  initialOpen?: boolean;
}

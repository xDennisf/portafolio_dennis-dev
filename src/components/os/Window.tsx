import React from 'react';
import { Rnd } from 'react-rnd';
import type { WindowState } from '../../types/os';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { Win98Icon } from '../ui/Win98Icon';

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ window, children }) => {
  const {
    activeWindowId,
    bringToFront,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    updateWindowSize,
    isMobile,
  } = useOS();
  const { t } = useLanguage();

  if (!window.isOpen || window.isMinimized) {
    return null;
  }

  const isActive = activeWindowId === window.id;
  const windowTitle = t.os.windowTitles[window.id as keyof typeof t.os.windowTitles] || window.title;

  // Mobile rendering: Fullscreen / Modal centered mode
  if (isMobile) {
    return (
      <div
        className="fixed inset-x-1 top-1 bottom-10 z-50 flex flex-col window shadow-2xl"
        onClick={() => bringToFront(window.id)}
        style={{ zIndex: window.zIndex }}
      >
        <div className={`title-bar select-none ${isActive ? '' : 'inactive'}`}>
          <div className="title-bar-text flex items-center gap-1.5 font-bold">
            <Win98Icon name={window.iconName} size={15} />
            <span>{windowTitle}</span>
          </div>
          <div className="title-bar-controls">
            <button
              aria-label="Minimize"
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(window.id);
              }}
            />
            <button
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(window.id);
              }}
            />
          </div>
        </div>
        <div className="window-body flex-1 overflow-auto m-1 p-2 bg-[#c0c0c0] dark:bg-[#1e293b]">
          {children}
        </div>
      </div>
    );
  }

  // Desktop rendering: Maximized or Draggable / Resizable Window
  if (window.isMaximized) {
    return (
      <div
        className="fixed left-0 top-0 right-0 bottom-8 z-40 flex flex-col window shadow-2xl"
        onClick={() => bringToFront(window.id)}
        style={{ zIndex: window.zIndex }}
      >
        <div
          className={`title-bar cursor-default select-none ${isActive ? '' : 'inactive'}`}
          onDoubleClick={() => maximizeWindow(window.id)}
        >
          <div className="title-bar-text flex items-center gap-1.5 font-bold">
            <Win98Icon name={window.iconName} size={15} />
            <span>{windowTitle}</span>
          </div>
          <div className="title-bar-controls">
            <button
              aria-label="Minimize"
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(window.id);
              }}
            />
            <button
              aria-label="Restore"
              onClick={(e) => {
                e.stopPropagation();
                maximizeWindow(window.id);
              }}
            />
            <button
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(window.id);
              }}
            />
          </div>
        </div>
        <div className="window-body flex-1 overflow-auto m-1 p-2 bg-[#c0c0c0] dark:bg-[#1e293b]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <Rnd
      size={{ width: window.size.width, height: window.size.height }}
      position={{ x: window.position.x, y: window.position.y }}
      minWidth={window.minWidth || 280}
      minHeight={window.minHeight || 200}
      bounds="window"
      dragHandleClassName="title-bar"
      onDragStart={() => bringToFront(window.id)}
      onDragStop={(_e, d) => {
        updateWindowPosition(window.id, { x: d.x, y: d.y });
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        updateWindowSize(window.id, {
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
        });
        updateWindowPosition(window.id, position);
      }}
      onMouseDown={() => bringToFront(window.id)}
      style={{ zIndex: window.zIndex }}
      className="flex flex-col select-none"
    >
      <div className="window w-full h-full flex flex-col shadow-lg overflow-hidden">
        <div
          className={`title-bar cursor-move select-none ${isActive ? '' : 'inactive'}`}
          onDoubleClick={() => maximizeWindow(window.id)}
        >
          <div className="title-bar-text flex items-center gap-1.5 font-bold text-xs truncate">
            <Win98Icon name={window.iconName} size={15} />
            <span>{windowTitle}</span>
          </div>
          <div className="title-bar-controls">
            <button
              aria-label="Minimize"
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(window.id);
              }}
            />
            <button
              aria-label="Maximize"
              onClick={(e) => {
                e.stopPropagation();
                maximizeWindow(window.id);
              }}
            />
            <button
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(window.id);
              }}
            />
          </div>
        </div>
        <div className="window-body flex-1 overflow-auto m-1 p-2 bg-[#c0c0c0] dark:bg-[#1e293b] select-text">
          {children}
        </div>
      </div>
    </Rnd>
  );
};

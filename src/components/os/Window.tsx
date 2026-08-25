import React from 'react';
import { Rnd } from 'react-rnd';
import type { WindowState } from '../../types/os';
import { useOS } from '../../context/OSContext';
import { useLanguage } from '../../context/LanguageContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Win98Icon } from '../ui/Win98Icon';
import { Minus, Square, Copy, X } from 'lucide-react';

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ window: win, children }) => {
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
  const { activeOS } = useOSTheme();

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const isActive = activeWindowId === win.id;
  const windowTitle = t.os.windowTitles[win.id as keyof typeof t.os.windowTitles] || win.title;

  // =========================================================================
  // 1. MACOS WINDOW COMPONENT
  // =========================================================================
  if (activeOS === 'macos') {
    const content = (
      <div
        className={`w-full h-full flex flex-col rounded-2xl bg-white/90 dark:bg-[#1e1e1e]/90 backdrop-blur-2xl border transition-shadow duration-150 overflow-hidden ${
          isActive
            ? 'border-black/20 dark:border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.35)]'
            : 'border-black/10 dark:border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.15)] opacity-95'
        }`}
      >
        {/* macOS Header with Traffic Lights */}
        <div
          onPointerDown={() => bringToFront(win.id)}
          onDoubleClick={() => maximizeWindow(win.id)}
          className="macos-drag-handle h-10 px-3.5 flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-[#f6f6f6]/80 dark:bg-[#282828]/80 cursor-move shrink-0 relative select-none"
        >
          {/* Left Traffic Lights */}
          <div className="flex items-center gap-2 z-10">
            {/* Close Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playWindowClose();
                closeWindow(win.id);
              }}
              className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] flex items-center justify-center text-[9px] font-bold text-transparent hover:text-black/70 cursor-pointer transition-colors p-0 leading-none"
              title="Close"
            >
              ✕
            </button>

            {/* Minimize Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                minimizeWindow(win.id);
              }}
              className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] flex items-center justify-center text-[9px] font-bold text-transparent hover:text-black/70 cursor-pointer transition-colors p-0 leading-none"
              title="Minimize"
            >
              ―
            </button>

            {/* Zoom / Maximize Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                maximizeWindow(win.id);
              }}
              className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] flex items-center justify-center text-[9px] font-bold text-transparent hover:text-black/70 cursor-pointer transition-colors p-0 leading-none"
              title="Zoom"
            >
              +
            </button>
          </div>

          {/* Centered Window Title */}
          <div className="absolute inset-x-0 mx-auto text-center pointer-events-none font-semibold text-xs text-slate-800 dark:text-slate-200">
            {windowTitle}
          </div>
        </div>

        {/* macOS Window Body Canvas */}
        <div className="flex-1 overflow-auto bg-white dark:bg-[#1e1e1e] p-0 m-0">
          {children}
        </div>
      </div>
    );

    if (isMobile || win.isMaximized) {
      return (
        <div
          className={`fixed left-0 right-0 z-40 flex flex-col p-2 ${
            isMobile ? 'inset-0 top-7 bottom-16' : 'top-7 bottom-20'
          }`}
          onClick={() => bringToFront(win.id)}
          style={{ zIndex: win.zIndex }}
        >
          {content}
        </div>
      );
    }

    return (
      <Rnd
        size={{ width: win.size.width, height: win.size.height }}
        position={{ x: win.position.x, y: win.position.y }}
        minWidth={win.minWidth || 320}
        minHeight={win.minHeight || 240}
        bounds="window"
        dragHandleClassName="macos-drag-handle"
        onDragStart={() => bringToFront(win.id)}
        onDragStop={(_e, d) => {
          updateWindowPosition(win.id, { x: d.x, y: d.y });
        }}
        onResizeStop={(_e, _direction, ref, _delta, position) => {
          updateWindowSize(win.id, {
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          });
          updateWindowPosition(win.id, position);
        }}
        onMouseDown={() => bringToFront(win.id)}
        style={{ zIndex: win.zIndex }}
        className="flex flex-col select-none"
      >
        {content}
      </Rnd>
    );
  }

  // =========================================================================
  // 2. WINDOWS 11 MODERN FLUENT WINDOW
  // =========================================================================
  if (activeOS === 'win11') {
    const content = (
      <div
        className={`w-full h-full flex flex-col rounded-xl bg-white/95 dark:bg-[#202020]/95 backdrop-blur-2xl border transition-shadow duration-150 overflow-hidden ${
          isActive
            ? 'border-blue-500/40 shadow-2xl ring-1 ring-black/5 dark:ring-white/10'
            : 'border-black/10 dark:border-white/10 shadow-lg opacity-95'
        }`}
      >
        {/* Win11 Titlebar */}
        <div
          onPointerDown={() => bringToFront(win.id)}
          onDoubleClick={() => maximizeWindow(win.id)}
          className="win11-drag-handle h-9 px-3 flex items-center justify-between border-b border-black/5 dark:border-white/5 bg-slate-100/70 dark:bg-black/30 cursor-move shrink-0 select-none"
        >
          <div className="flex items-center gap-2 font-medium text-xs text-slate-800 dark:text-slate-200 truncate">
            <Win98Icon name={win.iconName} size={16} />
            <span className="truncate">{windowTitle}</span>
          </div>

          <div className="flex items-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                minimizeWindow(win.id);
              }}
              className="w-10 h-7 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 text-gray-700 dark:text-gray-200 cursor-pointer"
              title="Minimize"
            >
              <Minus size={13} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                maximizeWindow(win.id);
              }}
              className="w-10 h-7 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 text-gray-700 dark:text-gray-200 cursor-pointer"
              title={win.isMaximized ? 'Restore' : 'Maximize'}
            >
              {win.isMaximized ? <Copy size={11} /> : <Square size={11} />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playWindowClose();
                closeWindow(win.id);
              }}
              className="w-10 h-7 flex items-center justify-center hover:bg-[#e81123] hover:text-white text-gray-700 dark:text-gray-200 cursor-pointer"
              title="Close"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Win11 Window Body */}
        <div className="flex-1 overflow-auto bg-slate-50/50 dark:bg-[#1a1a1a]/50 p-0 m-0">
          {children}
        </div>
      </div>
    );

    if (isMobile || win.isMaximized) {
      return (
        <div
          className={`fixed left-0 right-0 z-40 flex flex-col p-1.5 ${
            isMobile ? 'inset-0 top-0 bottom-14' : 'top-0 bottom-14'
          }`}
          onClick={() => bringToFront(win.id)}
          style={{ zIndex: win.zIndex }}
        >
          {content}
        </div>
      );
    }

    return (
      <Rnd
        size={{ width: win.size.width, height: win.size.height }}
        position={{ x: win.position.x, y: win.position.y }}
        minWidth={win.minWidth || 320}
        minHeight={win.minHeight || 220}
        bounds="window"
        dragHandleClassName="win11-drag-handle"
        onDragStart={() => bringToFront(win.id)}
        onDragStop={(_e, d) => {
          updateWindowPosition(win.id, { x: d.x, y: d.y });
        }}
        onResizeStop={(_e, _direction, ref, _delta, position) => {
          updateWindowSize(win.id, {
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          });
          updateWindowPosition(win.id, position);
        }}
        onMouseDown={() => bringToFront(win.id)}
        style={{ zIndex: win.zIndex }}
        className="flex flex-col select-none"
      >
        {content}
      </Rnd>
    );
  }

  // =========================================================================
  // 3. LINUX UBUNTU YARU WINDOW
  // =========================================================================
  if (activeOS === 'ubuntu') {
    const content = (
      <div
        className={`w-full h-full flex flex-col rounded-t-xl bg-[#2b2b2b] text-white shadow-2xl border border-black/40 overflow-hidden ${
          isActive ? 'shadow-[0_20px_50px_rgba(0,0,0,0.6)]' : 'opacity-95'
        }`}
      >
        {/* Ubuntu GNOME Header */}
        <div
          onPointerDown={() => bringToFront(win.id)}
          onDoubleClick={() => maximizeWindow(win.id)}
          className="ubuntu-drag-handle h-9 px-3 flex items-center justify-between border-b border-black/30 bg-[#3c3b37] cursor-move shrink-0 select-none"
        >
          <div className="flex items-center gap-2 font-bold text-xs truncate">
            <Win98Icon name={win.iconName} size={15} />
            <span className="truncate">{windowTitle}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                minimizeWindow(win.id);
              }}
              className="w-5 h-5 rounded-full bg-[#4a4944] hover:bg-[#5a5954] flex items-center justify-center text-xs text-white/80 cursor-pointer"
              title="Minimize"
            >
              <Minus size={11} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                maximizeWindow(win.id);
              }}
              className="w-5 h-5 rounded-full bg-[#4a4944] hover:bg-[#5a5954] flex items-center justify-center text-xs text-white/80 cursor-pointer"
              title={win.isMaximized ? 'Restore' : 'Maximize'}
            >
              {win.isMaximized ? <Copy size={10} /> : <Square size={10} />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playWindowClose();
                closeWindow(win.id);
              }}
              className="w-5 h-5 rounded-full bg-[#e95420] hover:bg-[#ff6e3a] flex items-center justify-center text-xs text-white cursor-pointer font-bold"
              title="Close"
            >
              <X size={11} />
            </button>
          </div>
        </div>

        {/* Ubuntu Window Body */}
        <div className="flex-1 overflow-auto bg-[#242424] text-white p-0 m-0">
          {children}
        </div>
      </div>
    );

    if (isMobile || win.isMaximized) {
      return (
        <div
          className={`fixed right-0 z-40 flex flex-col p-1.5 ${
            isMobile ? 'inset-0 top-7 bottom-0' : 'top-7 bottom-0 left-[54px]'
          }`}
          onClick={() => bringToFront(win.id)}
          style={{ zIndex: win.zIndex }}
        >
          {content}
        </div>
      );
    }

    return (
      <Rnd
        size={{ width: win.size.width, height: win.size.height }}
        position={{ x: win.position.x, y: win.position.y }}
        minWidth={win.minWidth || 320}
        minHeight={win.minHeight || 220}
        bounds="window"
        dragHandleClassName="ubuntu-drag-handle"
        onDragStart={() => bringToFront(win.id)}
        onDragStop={(_e, d) => {
          updateWindowPosition(win.id, { x: d.x, y: d.y });
        }}
        onResizeStop={(_e, _direction, ref, _delta, position) => {
          updateWindowSize(win.id, {
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          });
          updateWindowPosition(win.id, position);
        }}
        onMouseDown={() => bringToFront(win.id)}
        style={{ zIndex: win.zIndex }}
        className="flex flex-col select-none"
      >
        {content}
      </Rnd>
    );
  }

  // =========================================================================
  // 4. DEFAULT: WINDOWS 98 RETRO WINDOW
  // =========================================================================
  const renderWin98Controls = (isMax: boolean) => (
    <div className="title-bar-controls">
      <button
        aria-label="Minimize"
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playClick();
          minimizeWindow(win.id);
        }}
      />
      {isMax ? (
        <button
          aria-label="Restore"
          onClick={(e) => {
            e.stopPropagation();
            soundEngine.playClick();
            maximizeWindow(win.id);
          }}
        />
      ) : (
        <button
          aria-label="Maximize"
          onClick={(e) => {
            e.stopPropagation();
            soundEngine.playClick();
            maximizeWindow(win.id);
          }}
        />
      )}
      <button
        aria-label="Close"
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playWindowClose();
          closeWindow(win.id);
        }}
      />
    </div>
  );

  const win98Content = (
    <div className="window w-full h-full flex flex-col shadow-lg overflow-hidden">
      <div
        className={`title-bar cursor-move select-none ${isActive ? '' : 'inactive'}`}
        onDoubleClick={() => maximizeWindow(win.id)}
      >
        <div className="title-bar-text flex items-center gap-1.5 font-bold text-xs truncate">
          <Win98Icon name={win.iconName} size={15} />
          <span>{windowTitle}</span>
        </div>
        {renderWin98Controls(win.isMaximized)}
      </div>
      <div className="window-body flex-1 overflow-auto m-1 p-2 bg-[#c0c0c0] dark:bg-[#1e293b] select-text">
        {children}
      </div>
    </div>
  );

  if (isMobile || win.isMaximized) {
    return (
      <div
        className={`fixed left-0 right-0 z-40 flex flex-col ${
          isMobile ? 'inset-x-1 top-1 bottom-10' : 'top-0 bottom-12'
        }`}
        onClick={() => bringToFront(win.id)}
        style={{ zIndex: win.zIndex }}
      >
        {win98Content}
      </div>
    );
  }

  return (
    <Rnd
      size={{ width: win.size.width, height: win.size.height }}
      position={{ x: win.position.x, y: win.position.y }}
      minWidth={win.minWidth || 280}
      minHeight={win.minHeight || 200}
      bounds="window"
      dragHandleClassName="title-bar"
      onDragStart={() => bringToFront(win.id)}
      onDragStop={(_e, d) => {
        updateWindowPosition(win.id, { x: d.x, y: d.y });
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        updateWindowSize(win.id, {
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
        });
        updateWindowPosition(win.id, position);
      }}
      onMouseDown={() => bringToFront(win.id)}
      style={{ zIndex: win.zIndex }}
      className="flex flex-col select-none"
    >
      {win98Content}
    </Rnd>
  );
};

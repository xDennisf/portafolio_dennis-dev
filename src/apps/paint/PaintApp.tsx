import React, { useRef, useState, useEffect } from 'react';
import { soundEngine } from '../../hooks/useSoundEffects';
import { useLanguage } from '../../context/LanguageContext';
import { useOSTheme } from '../../context/OSThemeContext';
import { MacOSPaintView } from './MacOSPaintView';
import {
  Pencil,
  Paintbrush,
  Eraser,
  PaintBucket,
  Pipette,
  Type,
  Square,
  Circle,
  Slash,
  Sparkles,
  RotateCcw,
  Download,
  Trash2,
} from 'lucide-react';

const PAINT_COLORS = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
  '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
  '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040',
];

interface Tool {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export const PaintApp: React.FC = () => {
  const { language } = useLanguage();
  const { activeOS } = useOSTheme();

  // Render native macOS Paint / Canvas view when activeOS is macOS
  if (activeOS === 'macos') {
    return <MacOSPaintView />;
  }

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedTool, setSelectedTool] = useState<string>('pencil');
  const [currentColor, setCurrentColor] = useState<string>('#000080');
  const [brushSize, setBrushSize] = useState<number>(3);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const isEs = language === 'es';

  // Crisp High-Contrast Lucide Tool Icons
  const tools: Tool[] = [
    {
      id: 'pencil',
      name: isEs ? 'Lápiz' : 'Pencil',
      icon: <Pencil size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'brush',
      name: isEs ? 'Pincel' : 'Brush',
      icon: <Paintbrush size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'airbrush',
      name: isEs ? 'Aerógrafo / Spray' : 'Airbrush',
      icon: <Sparkles size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'eraser',
      name: isEs ? 'Borrador' : 'Eraser',
      icon: <Eraser size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'bucket',
      name: isEs ? 'Relleno' : 'Fill Bucket',
      icon: <PaintBucket size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'picker',
      name: isEs ? 'Cuentagotas' : 'Color Picker',
      icon: <Pipette size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'line',
      name: isEs ? 'Línea' : 'Line',
      icon: <Slash size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'rect',
      name: isEs ? 'Rectángulo' : 'Rectangle',
      icon: <Square size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'circle',
      name: isEs ? 'Círculo' : 'Circle',
      icon: <Circle size={15} strokeWidth={2.5} className="text-black" />,
    },
    {
      id: 'text',
      name: isEs ? 'Texto' : 'Text',
      icon: <Type size={15} strokeWidth={2.5} className="text-black font-bold" />,
    },
  ];

  // Draw the initial developer portrait on the canvas
  const drawDeveloperPortrait = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // 1. Clean White Canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // 2. Outer Retro Window Frame on Canvas
    ctx.fillStyle = '#c0c0c0';
    ctx.fillRect(15, 15, width - 30, height - 30);

    // 3D Borders on frame
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(15, 15, width - 30, 2);
    ctx.fillRect(15, 15, 2, height - 30);
    ctx.fillStyle = '#808080';
    ctx.fillRect(15, height - 17, width - 30, 2);
    ctx.fillRect(width - 17, 15, 2, height - 30);

    // 3. Navy Blue Title Bar on portrait
    ctx.fillStyle = '#000080';
    ctx.fillRect(18, 18, width - 36, 20);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px Tahoma, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('🖼️ DENNIS_FUENTES.BMP', 24, 32);

    // 4. Inner Canvas Window (Sunken Dark Blue Cyber Background)
    const innerX = 20;
    const innerY = 40;
    const innerW = width - 40;
    const innerH = height - 58;

    const grad = ctx.createLinearGradient(innerX, innerY, innerX, innerY + innerH);
    grad.addColorStop(0, '#000050');
    grad.addColorStop(1, '#001a40');
    ctx.fillStyle = grad;
    ctx.fillRect(innerX, innerY, innerW, innerH);

    // Grid lines for developer cyberpunk retro effect
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1;
    for (let x = innerX; x < innerX + innerW; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, innerY);
      ctx.lineTo(x, innerY + innerH);
      ctx.stroke();
    }
    for (let y = innerY; y < innerY + innerH; y += 16) {
      ctx.beginPath();
      ctx.moveTo(innerX, y);
      ctx.lineTo(innerX + innerW, y);
      ctx.stroke();
    }

    // 5. Developer Avatar Circle
    const centerX = width / 2;
    const avatarY = innerY + 60;

    // Glowing circle border
    ctx.beginPath();
    ctx.arc(centerX, avatarY, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#1084d0';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    // Developer Emoji
    ctx.font = '40px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('👨‍💻', centerX, avatarY);

    // 6. Name and Badges
    ctx.font = 'bold 14px Tahoma, sans-serif';
    ctx.fillStyle = '#ffff00';
    ctx.textAlign = 'center';
    ctx.fillText('Dennis Fuentes', centerX, innerY + 118);

    ctx.font = 'bold 11px "Courier New", monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('< FullStack Developer />', centerX, innerY + 136);

    // 7. Interactive Drawing Tag
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(centerX - 100, innerY + 152, 200, 20);
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(centerX - 100, innerY + 152, 200, 20);

    ctx.font = 'bold 10px Tahoma, sans-serif';
    ctx.fillStyle = '#000080';
    ctx.fillText(
      isEs ? '✏️ ¡Dibuja o personaliza sobre mí!' : '✏️ Draw or doodle over me!',
      centerX,
      innerY + 165
    );
  };

  // Initialize Canvas & Attach Native Non-Passive Touch Prevention
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    drawDeveloperPortrait(ctx, canvas.width, canvas.height);

    // Native touch listeners with { passive: false } to strictly block mobile browser panning/pulling
    const handleTouch = (e: TouchEvent) => {
      e.preventDefault();
    };

    canvas.addEventListener('touchstart', handleTouch, { passive: false });
    canvas.addEventListener('touchmove', handleTouch, { passive: false });
    canvas.addEventListener('touchend', handleTouch, { passive: false });

    return () => {
      canvas.removeEventListener('touchstart', handleTouch);
      canvas.removeEventListener('touchmove', handleTouch);
      canvas.removeEventListener('touchend', handleTouch);
    };
  }, [isEs]);

  const snapshotRef = useRef<ImageData | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);

  // Drawing Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in e && e.cancelable) {
      e.preventDefault();
    }
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    startPosRef.current = { x, y };
    snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);

    if (selectedTool === 'bucket') {
      soundEngine.playClick();
      ctx.fillStyle = currentColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    if (selectedTool === 'picker') {
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      const hex = `#${((1 << 24) + (pixel[0] << 16) + (pixel[1] << 8) + pixel[2]).toString(16).slice(1)}`;
      setCurrentColor(hex);
      soundEngine.playDing();
      setSelectedTool('pencil');
      return;
    }

    if (selectedTool === 'text') {
      const text = prompt(isEs ? 'Escribe tu texto para el lienzo:' : 'Enter text for canvas:');
      if (text) {
        ctx.font = 'bold 16px Tahoma, sans-serif';
        ctx.fillStyle = currentColor;
        ctx.fillText(text, x, y);
      }
      return;
    }

    if (selectedTool !== 'rect' && selectedTool !== 'circle' && selectedTool !== 'line') {
      ctx.beginPath();
      ctx.moveTo(x, y);
      draw(e);
    }
  };

  const stopDrawing = (e?: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (e && 'touches' in e && e.cancelable) {
      e.preventDefault();
    }
    setIsDrawing(false);
    startPosRef.current = null;
    snapshotRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in e && e.cancelable) {
      e.preventDefault();
    }
    if (!isDrawing && e.type !== 'mousedown' && e.type !== 'touchstart') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    if (selectedTool === 'airbrush') {
      ctx.fillStyle = currentColor;
      const density = 25;
      const radius = brushSize * 3;
      for (let i = 0; i < density; i++) {
        const offsetX = (Math.random() - 0.5) * radius * 2;
        const offsetY = (Math.random() - 0.5) * radius * 2;
        if (offsetX * offsetX + offsetY * offsetY <= radius * radius) {
          ctx.fillRect(x + offsetX, y + offsetY, 1.5, 1.5);
        }
      }
      return;
    }

    if (selectedTool === 'rect' && startPosRef.current && snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = brushSize;
      ctx.strokeRect(startPosRef.current.x, startPosRef.current.y, x - startPosRef.current.x, y - startPosRef.current.y);
      return;
    }

    if (selectedTool === 'circle' && startPosRef.current && snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = brushSize;
      const radiusX = Math.abs(x - startPosRef.current.x) / 2;
      const radiusY = Math.abs(y - startPosRef.current.y) / 2;
      const centerX = (startPosRef.current.x + x) / 2;
      const centerY = (startPosRef.current.y + y) / 2;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, Math.max(1, radiusX), Math.max(1, radiusY), 0, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    if (selectedTool === 'line' && startPosRef.current && snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = brushSize;
      ctx.beginPath();
      ctx.moveTo(startPosRef.current.x, startPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      return;
    }

    ctx.lineWidth =
      selectedTool === 'brush' ? brushSize * 3 : selectedTool === 'eraser' ? 18 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = selectedTool === 'eraser' ? '#ffffff' : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  // Menu Actions
  const handleResetPortrait = () => {
    soundEngine.playDing();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawDeveloperPortrait(ctx, canvas.width, canvas.height);
  };

  const handleClearBlank = () => {
    soundEngine.playClick();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleDownload = () => {
    soundEngine.playDing();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'dennis_fuentes_paint.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="flex flex-col h-full text-xs font-sans select-none bg-[#c0c0c0]">
      {/* Top Paint Menu / Actions Bar */}
      <div className="flex items-center gap-1.5 p-1 bg-[#c0c0c0] dark:bg-[#1e293b] border-b border-[#808080] text-xs">
        <button
          onClick={handleResetPortrait}
          className="px-2 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white flex items-center gap-1 cursor-pointer font-bold"
        >
          <RotateCcw size={12} className="text-[#000080] dark:text-[#38bdf8]" />
          <span>{isEs ? 'Restaurar Retrato' : 'Reset Portrait'}</span>
        </button>

        <button
          onClick={handleClearBlank}
          className="px-2 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-white active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white flex items-center gap-1 cursor-pointer"
        >
          <Trash2 size={12} className="text-gray-700 dark:text-gray-300" />
          <span>{isEs ? 'Lienzo en Blanco' : 'Blank Canvas'}</span>
        </button>

        <button
          onClick={handleDownload}
          className="px-2 py-0.5 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#dfdfdf] hover:bg-white dark:bg-[#334155] dark:hover:bg-[#475569] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white flex items-center gap-1 cursor-pointer text-[#000080] dark:text-[#38bdf8] font-bold ml-auto"
        >
          <Download size={12} />
          <span>{isEs ? 'Guardar PNG' : 'Save PNG'}</span>
        </button>
      </div>

      {/* Main Workspace: Left Tool Box + Center Canvas */}
      <div className="flex flex-1 overflow-hidden p-1.5 gap-1.5 items-stretch bg-[#dfdfdf] dark:bg-[#0f172a]">
        {/* Left Vertical Tool Box */}
        <div className="w-[66px] bg-[#c0c0c0] dark:bg-[#1e293b] p-1 border border-t-white border-l-white border-b-[#808080] border-r-[#808080] flex flex-col gap-1 shrink-0">
          <div className="text-[9px] font-bold text-center text-gray-700 dark:text-gray-300 uppercase border-b border-[#808080] pb-0.5">
            Tools
          </div>

          {/* 2-Column Tool Grid */}
          <div className="grid grid-cols-2 gap-1 justify-items-center">
            {tools.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.name}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedTool(t.id);
                }}
                style={{
                  minWidth: '26px',
                  maxWidth: '26px',
                  minHeight: '26px',
                  maxHeight: '26px',
                  width: '26px',
                  height: '26px',
                  padding: 0,
                  margin: 0,
                  boxSizing: 'border-box',
                }}
                className={`flex items-center justify-center cursor-pointer ${
                  selectedTool === t.id
                    ? 'border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-[#ffffff] dark:bg-[#0f172a] shadow-[inset_1px_1px_0px_#000]'
                    : 'border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf] dark:bg-[#334155] dark:hover:bg-[#475569] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white'
                }`}
              >
                {t.icon}
              </button>
            ))}
          </div>

          {/* Stroke Size Selector */}
          <div className="mt-auto border-t border-[#808080] pt-1 flex flex-col items-center gap-1">
            <span className="text-[8px] font-bold text-gray-600 dark:text-gray-300">SIZE</span>
            <div className="flex flex-col gap-0.5 w-full">
              {[2, 4, 8].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setBrushSize(size);
                  }}
                  style={{
                    minWidth: '100%',
                    maxWidth: '100%',
                    minHeight: '18px',
                    height: '18px',
                    padding: 0,
                    margin: 0,
                    boxSizing: 'border-box',
                  }}
                  className={`w-full flex items-center justify-center border cursor-pointer ${
                    brushSize === size
                      ? 'bg-white dark:bg-[#0f172a] border-black dark:border-gray-500 shadow-[inset_1px_1px_0px_#000]'
                      : 'bg-[#c0c0c0] dark:bg-[#334155] border-transparent hover:bg-[#dfdfdf] dark:hover:bg-[#475569]'
                  }`}
                >
                  <div
                    className="bg-black dark:bg-white rounded-full"
                    style={{ width: `${size * 1.6}px`, height: `${size * 1.6}px` }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center Canvas in Sunken Container */}
        <div
          className="flex-1 bg-[#808080] dark:bg-[#0b0f19] border-2 border-[#808080] shadow-[inset_2px_2px_0px_#000] p-1 sm:p-2 flex items-center justify-center overflow-hidden select-none relative"
          style={{ touchAction: 'none', overscrollBehavior: 'none' }}
        >
          <canvas
            ref={canvasRef}
            width={380}
            height={270}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseMove={draw}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
            style={{
              touchAction: 'none',
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
            }}
            className="cursor-crosshair shadow-[2px_2px_8px_rgba(0,0,0,0.5)] border border-black bg-white select-none"
          />
        </div>
      </div>

      {/* Bottom Color Palette Bar */}
      <div className="flex items-center gap-2 p-1 border-t border-white dark:border-slate-600 bg-[#c0c0c0] dark:bg-[#1e293b] shadow-sm">
        {/* Selected Color Box with 3D inset */}
        <div className="w-7 h-7 border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white dark:bg-[#0f172a] p-0.5 shadow-[inset_1px_1px_0px_#000] shrink-0">
          <div
            className="w-full h-full border border-black"
            style={{ backgroundColor: selectedTool === 'eraser' ? '#ffffff' : currentColor }}
          />
        </div>

        {/* 2-Row Palette Grid */}
        <div className="grid grid-rows-2 grid-flow-col gap-0.5 bg-white dark:bg-[#0f172a] p-1 border border-t-[#808080] border-l-[#808080] border-b-white border-r-white shadow-[inset_1px_1px_0px_#000] overflow-x-auto">
          {PAINT_COLORS.map((c, i) => (
            <div
              key={i}
              onClick={() => {
                soundEngine.playClick();
                setCurrentColor(c);
              }}
              title={c}
              className="w-3.5 h-3.5 border border-gray-400 cursor-pointer hover:scale-125 transition-transform"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        {/* Helpful Info label */}
        <div className="ml-auto text-[10px] text-gray-700 dark:text-gray-300 font-mono hidden sm:block">
          {isEs ? 'Modo: Pintar & Personalizar' : 'Mode: Paint & Draw'}
        </div>
      </div>
    </div>
  );
};

export default PaintApp;

import React, { useRef, useState, useEffect } from 'react';
import { soundEngine } from '../../hooks/useSoundEffects';
import { useLanguage } from '../../context/LanguageContext';
import {
  Pencil,
  Paintbrush,
  Eraser,
  PaintBucket,
  Square,
  Circle,
  RotateCcw,
  Download,
  Trash2,
  Sparkles,
} from 'lucide-react';

const MACOS_PALETTE = [
  '#000000', '#1c1c1e', '#48484a', '#8e8e93', '#ffffff',
  '#007aff', '#5856d6', '#af52de', '#ff2d55', '#ff3b30',
  '#ff9500', '#ffcc00', '#34c759', '#00c7be', '#30b0c7',
];

export const MacOSPaintView: React.FC = () => {
  const { language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedTool, setSelectedTool] = useState<string>('brush');
  const [currentColor, setCurrentColor] = useState<string>('#007aff');
  const [brushSize, setBrushSize] = useState<number>(4);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [lastPos, setLastPos] = useState<{ x: number; y: number } | null>(null);

  const snapshotRef = useRef<ImageData | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);

  const isEs = language === 'es';

  // Draw initial canvas (Modern Dennis Avatar + Canvas Background)
  const drawPortrait = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dark sleek blueprint/studio canvas
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0d1117');
    gradient.addColorStop(0.5, '#161b22');
    gradient.addColorStop(1, '#090d16');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle modern grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 24;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Avatar Center Circle
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2 - 25;

    // Outer Glow Ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, 52, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 122, 255, 0.15)';
    ctx.fill();

    // Avatar Gradient
    const avatarGrad = ctx.createLinearGradient(centerX - 44, centerY - 44, centerX + 44, centerY + 44);
    avatarGrad.addColorStop(0, '#007aff');
    avatarGrad.addColorStop(1, '#5856d6');
    ctx.beginPath();
    ctx.arc(centerX, centerY, 44, 0, Math.PI * 2);
    ctx.fillStyle = avatarGrad;
    ctx.fill();

    // Text Badge
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DF', centerX, centerY + 8);

    // Name & Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('Dennis Fuentes', centerX, centerY + 80);

    ctx.fillStyle = '#007aff';
    ctx.font = '600 13px system-ui, -apple-system, sans-serif';
    ctx.fillText('< Desarrollador Junior / FullStack />', centerX, centerY + 104);

    // Prompt Pill
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    const pillW = 260;
    const pillH = 28;
    const pillX = centerX - pillW / 2;
    const pillY = centerY + 125;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 11px system-ui, -apple-system, sans-serif';
    ctx.fillText(isEs ? '✏️ ¡Dibuja o garabatea encima!' : '✏️ Draw or doodle over me!', centerX, pillY + 18);
  };

  const clearBlank = () => {
    soundEngine.playClick();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    drawPortrait();
  }, []);

  const getCanvasPos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const pos = getCanvasPos(e);
    setIsDrawing(true);
    setLastPos(pos);
    startPosRef.current = pos;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Save snapshot of canvas before dragging shapes
    snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);

    if (selectedTool === 'bucket') {
      ctx.fillStyle = currentColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    if (selectedTool !== 'square' && selectedTool !== 'circle') {
      draw(e);
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    setLastPos(null);
    startPosRef.current = null;
    snapshotRef.current = null;
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentPos = getCanvasPos(e);

    ctx.strokeStyle = selectedTool === 'eraser' ? '#ffffff' : currentColor;
    ctx.fillStyle = selectedTool === 'eraser' ? '#ffffff' : currentColor;
    ctx.lineWidth = selectedTool === 'eraser' ? brushSize * 4 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (selectedTool === 'airbrush') {
      const density = 20;
      for (let i = 0; i < density; i++) {
        const offsetX = (Math.random() - 0.5) * brushSize * 5;
        const offsetY = (Math.random() - 0.5) * brushSize * 5;
        ctx.fillRect(currentPos.x + offsetX, currentPos.y + offsetY, 1.5, 1.5);
      }
    } else if (selectedTool === 'square' && startPosRef.current && snapshotRef.current) {
      // Restore canvas snapshot and draw clean single preview rectangle
      ctx.putImageData(snapshotRef.current, 0, 0);
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = brushSize;
      const width = currentPos.x - startPosRef.current.x;
      const height = currentPos.y - startPosRef.current.y;
      ctx.strokeRect(startPosRef.current.x, startPosRef.current.y, width, height);
    } else if (selectedTool === 'circle' && startPosRef.current && snapshotRef.current) {
      // Restore canvas snapshot and draw clean single preview circle/ellipse
      ctx.putImageData(snapshotRef.current, 0, 0);
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = brushSize;
      const radiusX = Math.abs(currentPos.x - startPosRef.current.x) / 2;
      const radiusY = Math.abs(currentPos.y - startPosRef.current.y) / 2;
      const centerX = (startPosRef.current.x + currentPos.x) / 2;
      const centerY = (startPosRef.current.y + currentPos.y) / 2;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, Math.max(1, radiusX), Math.max(1, radiusY), 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (lastPos) {
      ctx.beginPath();
      ctx.moveTo(lastPos.x, lastPos.y);
      ctx.lineTo(currentPos.x, currentPos.y);
      ctx.stroke();
      setLastPos(currentPos);
    }
  };

  const downloadArtwork = () => {
    soundEngine.playClick();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'dennis-fuentes-macos-canvas.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const tools = [
    { id: 'brush', icon: Paintbrush, label: isEs ? 'Pincel' : 'Brush' },
    { id: 'pencil', icon: Pencil, label: isEs ? 'Lápiz' : 'Pencil' },
    { id: 'airbrush', icon: Sparkles, label: isEs ? 'Spray' : 'Spray' },
    { id: 'eraser', icon: Eraser, label: isEs ? 'Borrador' : 'Eraser' },
    { id: 'bucket', icon: PaintBucket, label: isEs ? 'Relleno' : 'Fill' },
    { id: 'square', icon: Square, label: isEs ? 'Rectángulo' : 'Rectangle' },
    { id: 'circle', icon: Circle, label: isEs ? 'Círculo' : 'Circle' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#f5f5f7] dark:bg-[#18181b] text-slate-800 dark:text-slate-100 font-sans select-none overflow-hidden text-xs">
      {/* Top macOS Studio Toolbar */}
      <div className="px-3 py-2 bg-white/80 dark:bg-[#202022]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5 shrink-0 shadow-sm">
        {/* Tools segment */}
        <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 p-1 rounded-xl">
          {tools.map((t) => {
            const Icon = t.icon;
            const isActive = selectedTool === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedTool(t.id);
                }}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm scale-105'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
                title={t.label}
              >
                <Icon size={14} />
              </button>
            );
          })}
        </div>

        {/* Brush Size Slider */}
        <div className="flex items-center gap-2 bg-black/5 dark:bg-white/10 px-2.5 py-1 rounded-xl">
          <span className="text-[10px] text-gray-500 font-bold">{brushSize}px</span>
          <input
            type="range"
            min="1"
            max="24"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="w-16 h-1 bg-gray-300 dark:bg-gray-700 rounded-lg cursor-pointer accent-blue-600"
          />
        </div>

        {/* Color Palette */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          {MACOS_PALETTE.map((c) => (
            <button
              key={c}
              onClick={() => {
                soundEngine.playClick();
                setCurrentColor(c);
              }}
              className={`w-5 h-5 rounded-full transition-transform cursor-pointer border border-black/15 dark:border-white/20 ${
                currentColor === c ? 'scale-125 ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-[#18181b]' : 'hover:scale-110'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          <input
            type="color"
            value={currentColor}
            onChange={(e) => setCurrentColor(e.target.value)}
            className="w-6 h-6 rounded-full overflow-hidden cursor-pointer border-none bg-transparent"
            title="Selector de Color"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              soundEngine.playClick();
              drawPortrait();
            }}
            className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 font-medium text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            title="Restaurar Retrato"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">{isEs ? 'Retrato' : 'Portrait'}</span>
          </button>
          <button
            onClick={clearBlank}
            className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 font-medium text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            title="Lienzo en Blanco"
          >
            <Trash2 size={12} />
            <span className="hidden sm:inline">{isEs ? 'Limpiar' : 'Clear'}</span>
          </button>
          <button
            onClick={downloadArtwork}
            className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-all shadow-sm active:scale-95"
            title="Exportar PNG"
          >
            <Download size={12} />
            <span>{isEs ? 'Exportar' : 'Save PNG'}</span>
          </button>
        </div>
      </div>

      {/* Main Drawing Canvas Container */}
      <div className="flex-1 overflow-auto p-3 flex items-center justify-center bg-[#090d16]/10 dark:bg-black/40">
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-black/15 dark:border-white/15 bg-[#0d1117]">
          <canvas
            ref={canvasRef}
            width={640}
            height={440}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onMouseMove={draw}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
            className="cursor-crosshair block max-w-full h-auto touch-none"
          />
        </div>
      </div>
    </div>
  );
};

export default MacOSPaintView;

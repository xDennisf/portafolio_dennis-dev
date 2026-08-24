import React, { useRef, useState, useEffect } from 'react';
import { soundEngine } from '../../hooks/useSoundEffects';
import { useLanguage } from '../../context/LanguageContext';

const PAINT_COLORS = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
  '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
  '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040',
];

export const PaintApp: React.FC = () => {
  const { language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedTool, setSelectedTool] = useState<string>('pencil');
  const [currentColor, setCurrentColor] = useState<string>('#000080');
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const isEs = language === 'es';

  const tools = [
    { id: 'select', icon: '✂️', label: isEs ? 'Seleccionar' : 'Select' },
    { id: 'lasso', icon: '🪄', label: isEs ? 'Lazo' : 'Lasso' },
    { id: 'eraser', icon: '🧼', label: isEs ? 'Borrador' : 'Eraser' },
    { id: 'fill', icon: '🪣', label: isEs ? 'Relleno' : 'Fill' },
    { id: 'picker', icon: '💉', label: isEs ? 'Cuentagotas' : 'Color Picker' },
    { id: 'zoom', icon: '🔍', label: isEs ? 'Lupa' : 'Zoom' },
    { id: 'pencil', icon: '✏️', label: isEs ? 'Lápiz' : 'Pencil' },
    { id: 'brush', icon: '🖌️', label: isEs ? 'Pincel' : 'Brush' },
    { id: 'airbrush', icon: '💨', label: isEs ? 'Aerógrafo' : 'Airbrush' },
    { id: 'text', icon: '🅰️', label: isEs ? 'Texto' : 'Text' },
    { id: 'line', icon: '📏', label: isEs ? 'Línea' : 'Line' },
    { id: 'curve', icon: '〰️', label: isEs ? 'Curva' : 'Curve' },
    { id: 'rect', icon: '⬜', label: isEs ? 'Rectángulo' : 'Rectangle' },
    { id: 'circle', icon: '⭕', label: isEs ? 'Elipse' : 'Ellipse' },
  ];

  const menuItems = isEs
    ? ['Archivo', 'Edición', 'Ver', 'Imagen', 'Colores', 'Ayuda']
    : ['File', 'Edit', 'View', 'Image', 'Colors', 'Help'];

  // Initialize canvas with avatar placeholder
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill white canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw retro profile portrait placeholder
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Gradient background inside portrait
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#334155');
    ctx.fillStyle = grad;
    ctx.fillRect(24, 24, canvas.width - 48, canvas.height - 48);

    // Draw avatar silhouette / retro art
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2 - 15, 35, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2 + 50, 45, Math.PI, Math.PI * 2);
    ctx.fill();

    // Welcome text
    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(isEs ? '¡Dibuja sobre mí!' : 'Draw on me!', canvas.width / 2, canvas.height - 35);
  }, [language, isEs]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing && e.type !== 'mousedown' && e.type !== 'touchstart') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineWidth = selectedTool === 'brush' ? 6 : selectedTool === 'eraser' ? 12 : 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = selectedTool === 'eraser' ? '#ffffff' : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleClear = () => {
    soundEngine.playClick();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="flex flex-col h-full text-xs font-sans select-none bg-[#c0c0c0]">
      {/* Paint Menu */}
      <div className="flex items-center gap-2 px-1 py-0.5 border-b border-[#808080] text-[11px]">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => soundEngine.playClick()}
            className="hover:bg-[#000080] hover:text-white px-1 py-0.2 cursor-pointer"
          >
            {item}
          </button>
        ))}
        <button
          onClick={handleClear}
          className="ml-auto text-[10px] px-1.5 py-0.5 border border-[#808080] bg-[#dfdfdf] active:bg-[#c0c0c0] font-sans"
          title={isEs ? 'Limpiar Lienzo' : 'Clear Canvas'}
        >
          {isEs ? 'Limpiar' : 'Clear'}
        </button>
      </div>

      {/* Main Paint Workspace */}
      <div className="flex flex-1 overflow-hidden p-1 gap-1">
        {/* Tool Box (2 Columns) */}
        <div className="w-14 grid grid-cols-2 gap-0.5 p-0.5 bg-[#c0c0c0] border border-[#808080] shadow-[inset_1px_1px_0px_#fff]">
          {tools.map((tool) => (
            <button
              key={tool.id}
              title={tool.label}
              onClick={() => {
                soundEngine.playClick();
                setSelectedTool(tool.id);
              }}
              className={`w-6 h-6 flex items-center justify-center text-xs border ${
                selectedTool === tool.id
                  ? 'border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-[#dfdfdf] shadow-[inset_1px_1px_0px_#000]'
                  : 'border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#dfdfdf]'
              }`}
            >
              {tool.icon}
            </button>
          ))}
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-[#808080] p-1 flex items-center justify-center border border-[#808080]">
          <canvas
            ref={canvasRef}
            width={280}
            height={220}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseMove={draw}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
            className="cursor-crosshair bg-white shadow-md"
          />
        </div>
      </div>

      {/* Color Palette (2 Rows) */}
      <div className="flex items-center gap-2 p-1 border-t border-[#808080] bg-[#c0c0c0]">
        {/* Current selected color box */}
        <div className="w-6 h-6 border-2 border-[#808080] relative shadow-[inset_1px_1px_0px_#000]">
          <div
            className="w-full h-full"
            style={{ backgroundColor: currentColor }}
          />
        </div>

        {/* Color Palette Grid */}
        <div className="grid grid-rows-2 grid-flow-col gap-0.5">
          {PAINT_COLORS.map((c, i) => (
            <div
              key={i}
              onClick={() => {
                soundEngine.playClick();
                setCurrentColor(c);
              }}
              className="w-3.5 h-3.5 border border-[#808080] cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

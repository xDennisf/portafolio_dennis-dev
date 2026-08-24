import React from 'react';

interface RetroProgressBarProps {
  value: number; // 0 to 100
  maxSegments?: number;
  label?: string;
  className?: string;
}

export const RetroProgressBar: React.FC<RetroProgressBarProps> = ({
  value,
  maxSegments = 16,
  label,
  className = '',
}) => {
  const activeSegments = Math.round((Math.min(Math.max(value, 0), 100) / 100) * maxSegments);

  return (
    <div className={`flex flex-col gap-0.5 ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs font-bold font-sans tracking-wide text-black mb-0.5 uppercase">
          <span>{label}</span>
          <span className="text-[10px] text-gray-700 font-mono">{value}%</span>
        </div>
      )}
      {/* Sunken beveled container */}
      <div
        className="h-4 p-0.5 flex gap-[2px] bg-white border-2 overflow-hidden"
        style={{
          borderStyle: 'solid',
          borderColor: '#808080 #dfdfdf #dfdfdf #808080', // Inset 3D effect
        }}
      >
        {Array.from({ length: maxSegments }).map((_, index) => (
          <div
            key={index}
            className="h-full flex-1 transition-all duration-75"
            style={{
              backgroundColor: index < activeSegments ? '#000080' : 'transparent',
            }}
          />
        ))}
      </div>
    </div>
  );
};

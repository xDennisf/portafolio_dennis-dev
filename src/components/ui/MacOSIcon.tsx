import React from 'react';

export type MacOSIconName =
  | 'finder'
  | 'notes'
  | 'safari'
  | 'messages'
  | 'paint'
  | 'settings'
  | 'launchpad'
  | 'mail'
  | 'terminal'
  | 'siri';

interface MacOSIconProps {
  name: MacOSIconName | string;
  size?: number;
  className?: string;
}

export const MacOSIcon: React.FC<MacOSIconProps> = ({
  name,
  size = 48,
  className = '',
}) => {
  const normalized = name.toLowerCase().replace(/^icon-/, '');

  switch (normalized) {
    // 1. FINDER (Happy Mac classic 2-tone blue face)
    case 'finder':
    case 'landing':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="finderBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4bb3ff" />
              <stop offset="50%" stopColor="#1e8eff" />
              <stop offset="100%" stopColor="#0056cc" />
            </linearGradient>
            <linearGradient id="finderFaceR" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cce7ff" />
            </linearGradient>
            <linearGradient id="finderFaceL" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#70c2ff" />
              <stop offset="100%" stopColor="#96d4ff" />
            </linearGradient>
          </defs>
          {/* Base Squircle */}
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#finderBg)" />
          {/* Inner Glow Border */}
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* Left Half Face */}
          <path d="M 12 36 Q 12 24 24 24 L 50 24 L 50 76 L 24 76 Q 12 76 12 64 Z" fill="url(#finderFaceL)" />
          {/* Right Half Face */}
          <path d="M 50 24 L 76 24 Q 88 24 88 36 L 88 64 Q 88 76 76 76 L 50 76 Z" fill="url(#finderFaceR)" />
          {/* Center Split Smile Contour Line */}
          <path
            d="M 50 24 L 50 54 Q 38 54 38 60 Q 38 66 50 66 L 50 76"
            fill="none"
            stroke="#0a4699"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Left Eye */}
          <circle cx="34" cy="42" r="4.5" fill="#0a4699" />
          {/* Right Eye */}
          <circle cx="66" cy="42" r="4.5" fill="#0a4699" />
          {/* Smiling Mouth */}
          <path
            d="M 28 64 Q 50 82 72 64"
            fill="none"
            stroke="#0a4699"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      );

    // 2. NOTES (Yellow notebook with orange header and ruled lines)
    case 'notes':
    case 'about':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="notesPaper" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fff7d6" />
              <stop offset="100%" stopColor="#fedb41" />
            </linearGradient>
            <linearGradient id="notesHeader" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffab10" />
              <stop offset="100%" stopColor="#e88300" />
            </linearGradient>
          </defs>
          {/* Base Paper Squircle */}
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#notesPaper)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          {/* Top Orange Header Band */}
          <path d="M 2 24 Q 2 2 24 2 L 76 2 Q 98 2 98 24 L 98 26 L 2 26 Z" fill="url(#notesHeader)" />
          {/* Stitch Marks in Header */}
          <line x1="12" y1="20" x2="88" y2="20" stroke="#ffd480" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Yellow Ruled Lines */}
          <line x1="14" y1="38" x2="86" y2="38" stroke="#f0be20" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="52" x2="86" y2="52" stroke="#f0be20" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="66" x2="86" y2="66" stroke="#f0be20" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="80" x2="68" y2="80" stroke="#f0be20" strokeWidth="2" strokeLinecap="round" />
          {/* Pencil Tip Detail */}
          <path d="M 72 82 L 86 68 L 88 74 L 78 84 Z" fill="#d97706" />
          <path d="M 86 68 L 89 65 L 93 69 L 90 72 Z" fill="#b45309" />
        </svg>
      );

    // 3. SAFARI (Blue gradient compass with authentic red-white pointer)
    case 'safari':
    case 'projects':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="safariBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <radialGradient id="safariDial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2cb5ff" />
              <stop offset="60%" stopColor="#0077ff" />
              <stop offset="100%" stopColor="#0050db" />
            </radialGradient>
            <linearGradient id="needleRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff453a" />
              <stop offset="100%" stopColor="#d70015" />
            </linearGradient>
            <linearGradient id="needleWhite" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          {/* Squircle base */}
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#safariBg)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          {/* Inner Compass Disc */}
          <circle cx="50" cy="50" r="41" fill="url(#safariDial)" />
          {/* Degree Ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="12"
              x2="50"
              y2={deg % 90 === 0 ? "17" : "15"}
              stroke="white"
              strokeWidth={deg % 90 === 0 ? "2" : "1"}
              strokeOpacity="0.85"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          {/* Compass Needle (Red pointing NE, White pointing SW) */}
          <g transform="rotate(45 50 50)">
            {/* North (Red) Needle */}
            <polygon points="50,14 56,50 44,50" fill="url(#needleRed)" />
            {/* South (White) Needle */}
            <polygon points="50,86 56,50 44,50" fill="url(#needleWhite)" />
            {/* Center Pivot Bezel */}
            <circle cx="50" cy="50" r="5" fill="#ffffff" />
            <circle cx="50" cy="50" r="2.5" fill="#d70015" />
          </g>
        </svg>
      );

    // 4. MESSAGES (Vibrant emerald green bubble with speech tail)
    case 'messages':
    case 'contact':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="msgBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4cd964" />
              <stop offset="100%" stopColor="#28cd41" />
            </linearGradient>
          </defs>
          {/* Squircle base */}
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#msgBg)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* White Message Bubble */}
          <path
            d="M 50 20 C 30 20 14 33 14 49 C 14 58 19 66 28 72 L 24 82 L 36 78 C 40 79 45 80 50 80 C 70 80 86 67 86 50 C 86 33 70 20 50 20 Z"
            fill="#ffffff"
          />
        </svg>
      );

    // 5. PAINT / PALETTE (Artist wooden palette with colorful paint dollops)
    case 'paint':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="paintBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6480" />
              <stop offset="50%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
            <linearGradient id="paletteWood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fdf2f8" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#paintBg)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* Palette Outline */}
          <path
            d="M 50 18 C 30 18 16 32 16 52 C 16 72 32 82 48 82 C 54 82 58 78 58 72 C 58 68 56 66 56 62 C 56 56 60 52 66 52 C 76 52 84 60 84 48 C 84 30 68 18 50 18 Z"
            fill="url(#paletteWood)"
          />
          {/* Paint Dots */}
          <circle cx="34" cy="36" r="6" fill="#ef4444" />
          <circle cx="50" cy="30" r="6" fill="#f59e0b" />
          <circle cx="66" cy="36" r="6" fill="#10b981" />
          <circle cx="30" cy="52" r="6" fill="#3b82f6" />
          <circle cx="38" cy="68" r="6" fill="#8b5cf6" />
          {/* Thumb hole */}
          <circle cx="70" cy="66" r="5" fill="#f43f5e" />
        </svg>
      );

    // 6. SETTINGS / SWITCHER (Dual titanium gears)
    case 'settings':
    case 'switcher':
    case 'system':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="settingsBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <radialGradient id="gearMetal" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="70%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#settingsBg)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* Big Center Gear */}
          <circle cx="50" cy="50" r="30" fill="url(#gearMetal)" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <rect
              key={deg}
              x="46"
              y="14"
              width="8"
              height="10"
              rx="2"
              fill="url(#gearMetal)"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          {/* Center Hole */}
          <circle cx="50" cy="50" r="12" fill="#64748b" />
          <circle cx="50" cy="50" r="9" fill="#475569" />
        </svg>
      );

    // 7. LAUNCHPAD (Rocket over cosmic gradient)
    case 'launchpad':
    case 'rocket':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="launchBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
            <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#launchBg)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* Rocket Group rotated 45 deg */}
          <g transform="translate(50, 48) rotate(45) translate(-24, -36)">
            {/* Rocket Tail Flame */}
            <polygon points="24,60 18,78 24,72 30,78" fill="#f59e0b" />
            <polygon points="24,62 20,74 24,70 28,74" fill="#ef4444" />
            {/* Rocket Left Fin */}
            <path d="M 12 48 L 4 58 L 14 56 Z" fill="#ef4444" />
            {/* Rocket Right Fin */}
            <path d="M 36 48 L 44 58 L 34 56 Z" fill="#ef4444" />
            {/* Rocket Fuselage */}
            <path d="M 24 10 C 14 26 14 48 14 56 L 34 56 C 34 48 34 26 24 10 Z" fill="url(#rocketBody)" />
            {/* Rocket Porthole Window */}
            <circle cx="24" cy="30" r="5" fill="#3b82f6" stroke="#94a3b8" strokeWidth="1.5" />
          </g>
        </svg>
      );

    // 8. CLIPPY / SIRI (Prismatic Glowing Apple Intelligence / Siri Orb)
    case 'clippy':
    case 'siri':
    case 'assistant':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="siriBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="siriGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="35%" stopColor="#8b5cf6" />
              <stop offset="70%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#siriBg)" />
          <rect x="2.5" y="2.5" width="95" height="95" rx="21.5" ry="21.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* Outer glowing ring */}
          <circle cx="50" cy="50" r="32" fill="none" stroke="url(#siriGlow)" strokeWidth="8" strokeOpacity="0.8" />
          {/* Inner fluid curve */}
          <path
            d="M 28 50 Q 38 28 50 50 T 72 50"
            fill="none"
            stroke="url(#siriGlow)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Core glow */}
          <circle cx="50" cy="50" r="10" fill="#ffffff" fillOpacity="0.85" />
        </svg>
      );

    // Default Fallback
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="defaultBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#defaultBg)" />
          <circle cx="50" cy="50" r="20" fill="#ffffff" />
        </svg>
      );
  }
};

export default MacOSIcon;

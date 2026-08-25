import React from 'react';

export type Win11IconName =
  | 'start'
  | 'logo'
  | 'explorer'
  | 'landing'
  | 'notes'
  | 'notepad'
  | 'about'
  | 'edge'
  | 'safari'
  | 'projects'
  | 'paint'
  | 'mail'
  | 'messages'
  | 'contact'
  | 'settings'
  | 'copilot'
  | 'siri'
  | 'clippy'
  | 'search'
  | 'widgets'
  | 'terminal'
  | 'trash'
  | 'folder';

interface Win11IconProps {
  name: Win11IconName | string;
  size?: number;
  className?: string;
}

export const Win11Icon: React.FC<Win11IconProps> = ({
  name,
  size = 48,
  className = '',
}) => {
  const normalized = name.toLowerCase().replace(/^icon-/, '');

  switch (normalized) {
    // 1. WINDOWS 11 START LOGO (4 Vibrant Blue Fluent Squares with 3D bevel lighting)
    case 'start':
    case 'logo':
    case 'win11':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_10px_rgba(0,120,212,0.4)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="win11TopLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00b4f0" />
              <stop offset="100%" stopColor="#0078d4" />
            </linearGradient>
            <linearGradient id="win11TopRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00c8f8" />
              <stop offset="100%" stopColor="#0086e6" />
            </linearGradient>
            <linearGradient id="win11BottomLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0078d4" />
              <stop offset="100%" stopColor="#005a9e" />
            </linearGradient>
            <linearGradient id="win11BottomRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0086e6" />
              <stop offset="100%" stopColor="#0063b1" />
            </linearGradient>
          </defs>
          {/* 4 Fluent Soft Rectangles */}
          <rect x="10" y="10" width="37" height="37" rx="3.5" fill="url(#win11TopLeft)" />
          <rect x="53" y="10" width="37" height="37" rx="3.5" fill="url(#win11TopRight)" />
          <rect x="10" y="53" width="37" height="37" rx="3.5" fill="url(#win11BottomLeft)" />
          <rect x="53" y="53" width="37" height="37" rx="3.5" fill="url(#win11BottomRight)" />
          {/* Subtle top gloss line */}
          <path d="M12 12 H45 V22 H12 Z" fill="white" opacity="0.18" />
          <path d="M55 12 H88 V22 H55 Z" fill="white" opacity="0.22" />
        </svg>
      );

    // 2. FILE EXPLORER (Fluent Yellow/Amber folder with Cyan tab)
    case 'explorer':
    case 'landing':
    case 'folder':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(234,179,8,0.35)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="folderTab" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d2ff" />
              <stop offset="100%" stopColor="#0078d4" />
            </linearGradient>
            <linearGradient id="folderBack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffca28" />
              <stop offset="100%" stopColor="#f57c00" />
            </linearGradient>
            <linearGradient id="folderFront" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe082" />
              <stop offset="50%" stopColor="#ffb300" />
              <stop offset="100%" stopColor="#f57f17" />
            </linearGradient>
          </defs>
          {/* Back Tab */}
          <rect x="12" y="18" width="38" height="24" rx="6" fill="url(#folderTab)" />
          <rect x="12" y="24" width="76" height="58" rx="8" fill="url(#folderBack)" />
          {/* Paper Sheets inside */}
          <rect x="22" y="28" width="56" height="30" rx="3" fill="#ffffff" opacity="0.9" />
          <rect x="26" y="34" width="32" height="3" rx="1.5" fill="#0078d4" opacity="0.5" />
          {/* Front Flap */}
          <path
            d="M 12 40 L 40 40 L 48 46 L 88 46 Q 90 46 90 49 L 90 78 Q 90 84 84 84 L 16 84 Q 10 84 10 78 L 10 43 Q 10 40 12 40 Z"
            fill="url(#folderFront)"
          />
          {/* Gloss highlight */}
          <path d="M 12 42 L 86 48" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />
        </svg>
      );

    // 3. NOTEPAD / ABOUT (Fluent Blue Notebook with Orange Accents)
    case 'notes':
    case 'notepad':
    case 'about':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,120,212,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="notepadCover" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0078d4" />
              <stop offset="100%" stopColor="#004e8c" />
            </linearGradient>
            <linearGradient id="notepadPages" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="penGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff9800" />
              <stop offset="100%" stopColor="#e65100" />
            </linearGradient>
          </defs>
          {/* Back Book Cover */}
          <rect x="14" y="10" width="70" height="80" rx="8" fill="url(#notepadCover)" />
          {/* White Paper Leaf */}
          <rect x="22" y="14" width="60" height="72" rx="4" fill="url(#notepadPages)" />
          {/* Horizontal Text Lines */}
          <rect x="30" y="26" width="36" height="4" rx="2" fill="#94a3b8" />
          <rect x="30" y="36" width="44" height="3" rx="1.5" fill="#cbd5e1" />
          <rect x="30" y="44" width="40" height="3" rx="1.5" fill="#cbd5e1" />
          <rect x="30" y="52" width="44" height="3" rx="1.5" fill="#cbd5e1" />
          <rect x="30" y="60" width="28" height="3" rx="1.5" fill="#cbd5e1" />
          {/* Orange Stylus Pen */}
          <g transform="rotate(35 68 62)">
            <rect x="62" y="24" width="10" height="44" rx="3" fill="url(#penGrad)" />
            <polygon points="62,68 72,68 67,78" fill="#475569" />
            <polygon points="65,74 69,74 67,78" fill="#1e293b" />
            <rect x="62" y="30" width="10" height="4" fill="#ffd54f" />
          </g>
        </svg>
      );

    // 4. MICROSOFT EDGE / PROJECTS (Cyan & Deep Blue Luminous Swirl)
    case 'edge':
    case 'safari':
    case 'projects':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_14px_rgba(0,180,240,0.4)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="edgeCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f2fe" />
              <stop offset="100%" stopColor="#4facfe" />
            </linearGradient>
            <linearGradient id="edgeBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0072ff" />
              <stop offset="100%" stopColor="#00c6ff" />
            </linearGradient>
            <linearGradient id="edgeDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a58ca" />
              <stop offset="100%" stopColor="#021b79" />
            </linearGradient>
            <linearGradient id="edgeGreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2af598" />
              <stop offset="100%" stopColor="#009efd" />
            </linearGradient>
          </defs>
          {/* Outer Wave Base */}
          <path
            d="M 50 12 C 72 12 88 28 88 50 C 88 72 70 88 48 88 C 22 88 12 68 12 50 C 12 40 18 30 26 24 C 28 22 32 26 30 28 C 24 34 20 42 20 50 C 20 66 32 78 48 78 C 66 78 78 64 78 50 C 78 34 66 22 50 22 C 38 22 28 30 24 40 C 22 44 16 42 16 38 C 20 22 34 12 50 12 Z"
            fill="url(#edgeDark)"
          />
          {/* Inner Swirl */}
          <path
            d="M 50 14 C 70 14 86 30 86 50 C 86 64 78 74 68 80 C 66 74 62 66 54 62 C 40 56 34 62 26 50 C 22 42 26 30 36 24 C 40 22 44 26 42 28 C 36 34 32 40 34 46 C 36 52 44 50 50 52 C 60 56 66 64 68 70 C 74 64 78 56 78 50 C 78 36 66 24 50 24 C 42 24 34 28 30 34 C 28 36 24 34 26 30 C 32 20 40 14 50 14 Z"
            fill="url(#edgeCyan)"
          />
          {/* Glowing Head Swirl */}
          <circle cx="50" cy="50" r="22" fill="url(#edgeGreen)" opacity="0.9" />
          <circle cx="48" cy="48" r="16" fill="url(#edgeBlue)" />
        </svg>
      );

    // 5. WINDOWS 11 PAINT (Modern Translucent Palette with Color Swatches)
    case 'paint':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(236,72,153,0.35)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="paletteBase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id="brushWood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          {/* Modern Palette Body */}
          <path
            d="M 50 10 C 24 10 10 26 10 50 C 10 74 26 88 48 88 C 58 88 64 82 64 74 C 64 68 68 64 74 64 C 82 64 90 56 90 46 C 90 26 74 10 50 10 Z"
            fill="url(#paletteBase)"
            stroke="#cbd5e1"
            strokeWidth="2"
          />
          {/* Thumb Hole */}
          <ellipse cx="64" cy="72" rx="6" ry="8" fill="#94a3b8" opacity="0.35" />
          {/* Color Dots */}
          <circle cx="30" cy="28" r="7" fill="#ef4444" />
          <circle cx="50" cy="24" r="7" fill="#f59e0b" />
          <circle cx="70" cy="30" r="7" fill="#10b981" />
          <circle cx="26" cy="48" r="7" fill="#0078d4" />
          <circle cx="32" cy="68" r="7" fill="#a855f7" />
          {/* Paint Brush across palette */}
          <g transform="rotate(-30 65 50)">
            <rect x="62" y="10" width="6" height="50" rx="3" fill="url(#brushWood)" />
            <rect x="60" y="58" width="10" height="12" rx="2" fill="#94a3b8" />
            <path d="M 60 70 C 60 80 65 84 65 84 C 65 84 70 80 70 70 Z" fill="#0078d4" />
          </g>
        </svg>
      );

    // 6. OUTLOOK / MAIL / CONTACT (Fluent Blue Envelope with Letter)
    case 'mail':
    case 'messages':
    case 'contact':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,120,212,0.35)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="mailBack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0078d4" />
              <stop offset="100%" stopColor="#004578" />
            </linearGradient>
            <linearGradient id="mailFront" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2886de" />
              <stop offset="100%" stopColor="#005a9e" />
            </linearGradient>
            <linearGradient id="mailFlap" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#50e6ff" />
              <stop offset="100%" stopColor="#0078d4" />
            </linearGradient>
          </defs>
          {/* Envelope Body Back */}
          <rect x="12" y="24" width="76" height="54" rx="8" fill="url(#mailBack)" />
          {/* Inner Letter Paper */}
          <rect x="20" y="16" width="60" height="42" rx="4" fill="#ffffff" />
          <rect x="28" y="24" width="30" height="3" rx="1.5" fill="#0078d4" />
          <rect x="28" y="32" width="44" height="2.5" rx="1.25" fill="#94a3b8" />
          <rect x="28" y="38" width="38" height="2.5" rx="1.25" fill="#94a3b8" />
          {/* Envelope Front Wings */}
          <path
            d="M 12 78 L 50 48 L 88 78 Q 88 78 84 78 L 16 78 Q 12 78 12 78 Z"
            fill="url(#mailFront)"
          />
          <path
            d="M 12 28 L 50 56 L 88 28"
            stroke="url(#mailFlap)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {/* Folded Shadow */}
          <polygon points="12,28 50,56 12,74" fill="#003e6b" opacity="0.3" />
          <polygon points="88,28 50,56 88,74" fill="#003e6b" opacity="0.3" />
        </svg>
      );

    // 7. SETTINGS / SWITCHER (Titanium Fluent Radial Gear)
    case 'settings':
    case 'switcher':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,120,212,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="gearGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00b4f0" />
              <stop offset="50%" stopColor="#0078d4" />
              <stop offset="100%" stopColor="#004e8c" />
            </linearGradient>
            <radialGradient id="gearCenter" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </radialGradient>
          </defs>
          {/* Outer Gear Teeth */}
          <g fill="url(#gearGrad)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="43"
                y="10"
                width="14"
                height="80"
                rx="4"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="32" />
          </g>
          {/* Center Hole */}
          <circle cx="50" cy="50" r="18" fill="url(#gearCenter)" />
          <circle cx="50" cy="50" r="10" fill="#0f172a" />
        </svg>
      );

    // 8. MICROSOFT COPILOT / ASSISTANT (Chromatic Infinity Loop)
    case 'copilot':
    case 'clippy':
    case 'siri':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_16px_rgba(168,85,247,0.4)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="copilotLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4b4b" />
              <stop offset="40%" stopColor="#ff8a00" />
              <stop offset="100%" stopColor="#e52e71" />
            </linearGradient>
            <linearGradient id="copilotRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d2ff" />
              <stop offset="50%" stopColor="#3a7bd5" />
              <stop offset="100%" stopColor="#8a2387" />
            </linearGradient>
          </defs>
          {/* Infinity Flow Loop */}
          <path
            d="M 32 30 C 18 30 10 40 10 52 C 10 66 22 76 36 76 C 46 76 52 70 58 62 L 42 38 C 38 32 36 30 32 30 Z"
            fill="url(#copilotLeft)"
          />
          <path
            d="M 68 70 C 82 70 90 60 90 48 C 90 34 78 24 64 24 C 54 24 48 30 42 38 L 58 62 C 62 68 64 70 68 70 Z"
            fill="url(#copilotRight)"
          />
        </svg>
      );

    // 9. WINDOWS SEARCH (Fluent Blue/Purple Lens)
    case 'search':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_10px_rgba(0,120,212,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="searchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d2ff" />
              <stop offset="100%" stopColor="#0078d4" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r="26" fill="none" stroke="url(#searchGrad)" strokeWidth="9" />
          <line
            x1="63"
            y1="63"
            x2="85"
            y2="85"
            stroke="url(#searchGrad)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="38" cy="38" r="6" fill="#ffffff" opacity="0.6" />
        </svg>
      );

    // 10. WINDOWS WIDGETS (4 Soft Rounded Cards in Grid)
    case 'widgets':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_10px_rgba(0,120,212,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="widget1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00c6ff" />
              <stop offset="100%" stopColor="#0072ff" />
            </linearGradient>
            <linearGradient id="widget2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffb300" />
              <stop offset="100%" stopColor="#f57c00" />
            </linearGradient>
          </defs>
          <rect x="14" y="14" width="32" height="32" rx="7" fill="url(#widget1)" />
          <rect x="54" y="14" width="32" height="32" rx="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="14" y="54" width="32" height="32" rx="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="54" y="54" width="32" height="32" rx="7" fill="url(#widget2)" />
        </svg>
      );

    // 11. LINKEDIN FLUENT
    case 'linkedin':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(10,102,194,0.4)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="inGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0077b5" />
              <stop offset="100%" stopColor="#004182" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="80" height="80" rx="18" fill="url(#inGrad)" />
          <circle cx="32" cy="32" r="7" fill="#ffffff" />
          <rect x="25" y="44" width="14" height="34" rx="3" fill="#ffffff" />
          <path
            d="M 48 44 L 62 44 L 62 50 C 65 45 72 43 78 47 C 84 51 84 58 84 66 L 84 78 L 70 78 L 70 66 C 70 60 68 56 62 56 C 56 56 54 60 54 66 L 54 78 L 48 78 Z"
            fill="#ffffff"
          />
        </svg>
      );

    // 12. GITHUB FLUENT
    case 'github':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="ghGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#374151" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="80" height="80" rx="18" fill="url(#ghGrad)" />
          <path
            d="M50 20C33.4 20 20 33.4 20 50c0 13.3 8.6 24.5 20.6 28.5 1.5.3 2-.7 2-1.4v-5.4c-8.4 1.8-10.2-3.6-10.2-3.6-1.4-3.5-3.4-4.4-3.4-4.4-2.7-1.9.2-1.8.2-1.8 3 .2 4.6 3.1 4.6 3.1 2.7 4.6 7.1 3.3 8.8 2.5.3-2 1.1-3.3 2-4-6.7-.8-13.7-3.3-13.7-14.8 0-3.3 1.2-5.9 3.1-8-.3-.8-1.3-3.8.3-7.9 0 0 2.5-.8 8.2 3.1 2.4-.7 5-1 7.5-1s5.1.3 7.5 1c5.7-3.9 8.2-3.1 8.2-3.1 1.6 4.1.6 7.1.3 7.9 1.9 2.1 3.1 4.7 3.1 8 0 11.6-7.1 14-13.8 14.8 1.1 1 2.1 2.8 2.1 5.7v8.5c0 .8.5 1.8 2.1 1.4C71.4 74.5 80 63.3 80 50c0-16.6-13.4-30-30-30z"
            fill="#ffffff"
          />
        </svg>
      );

    // 13. RECENT FILE / DOCUMENT (Blue document with folded corner)
    case 'file':
    case 'doc':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_8px_rgba(0,120,212,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="fileBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00a4ef" />
              <stop offset="100%" stopColor="#0078d4" />
            </linearGradient>
          </defs>
          <path
            d="M 22 14 L 58 14 L 78 34 L 78 84 Q 78 88 74 88 L 26 88 Q 22 88 22 84 Z"
            fill="url(#fileBlue)"
          />
          <path d="M 58 14 L 58 34 L 78 34 Z" fill="#ffffff" opacity="0.8" />
          <rect x="32" y="44" width="36" height="4" rx="2" fill="#ffffff" opacity="0.9" />
          <rect x="32" y="54" width="36" height="4" rx="2" fill="#ffffff" opacity="0.7" />
          <rect x="32" y="64" width="24" height="4" rx="2" fill="#ffffff" opacity="0.7" />
        </svg>
      );

    // 14. CALCULATOR
    case 'calculator':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-[0_4px_10px_rgba(0,120,212,0.3)] transition-transform ${className}`}
        >
          <defs>
            <linearGradient id="calcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0078d4" />
              <stop offset="100%" stopColor="#004e8c" />
            </linearGradient>
          </defs>
          <rect x="18" y="12" width="64" height="76" rx="10" fill="url(#calcGrad)" />
          <rect x="26" y="20" width="48" height="18" rx="4" fill="#0f172a" />
          <text x="68" y="34" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="end">
            128
          </text>
          {/* Keypad */}
          <circle cx="34" cy="48" r="4" fill="#ffffff" opacity="0.8" />
          <circle cx="50" cy="48" r="4" fill="#ffffff" opacity="0.8" />
          <circle cx="66" cy="48" r="4" fill="#ff9800" />
          <circle cx="34" cy="62" r="4" fill="#ffffff" opacity="0.8" />
          <circle cx="50" cy="62" r="4" fill="#ffffff" opacity="0.8" />
          <circle cx="66" cy="62" r="4" fill="#ff9800" />
          <circle cx="34" cy="76" r="4" fill="#ffffff" opacity="0.8" />
          <circle cx="50" cy="76" r="4" fill="#ffffff" opacity="0.8" />
          <circle cx="66" cy="76" r="4" fill="#00d2ff" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <rect x="10" y="10" width="80" height="80" rx="16" fill="#0078d4" />
          <text x="50" y="58" fill="white" fontSize="22" fontWeight="bold" textAnchor="middle">
            W11
          </text>
        </svg>
      );
  }
};

export default Win11Icon;

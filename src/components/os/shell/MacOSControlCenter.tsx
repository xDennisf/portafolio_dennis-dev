import React, { useState } from 'react';
import { useTheme } from '../../../context/ThemeContext';
import { useOSTheme } from '../../../context/OSThemeContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useOS } from '../../../context/OSContext';
import { soundEngine } from '../../../hooks/useSoundEffects';
import {
  Wifi,
  Bluetooth,
  Moon,
  Sun,
  Volume2,
  Sparkles,
  Monitor,
} from 'lucide-react';

interface MacOSControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MacOSControlCenter: React.FC<MacOSControlCenterProps> = ({ isOpen, onClose }) => {
  const { isDark, toggleTheme } = useTheme();
  const { openOSSwitcher } = useOSTheme();
  const { language, setLanguage } = useLanguage();
  const { switchToLanding } = useOS();

  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [brightness, setBrightness] = useState(85);
  const [volume, setVolume] = useState(75);

  const isEs = language === 'es';

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-transparent"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-8 right-2 w-[calc(100vw-16px)] sm:w-80 max-w-[340px] bg-white/85 dark:bg-[#1e1e1e]/90 backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl p-3 shadow-2xl z-50 animate-scaleUp select-none text-xs text-slate-800 dark:text-slate-100"
      >
        {/* Top 2x2 Grid: Network Modules + Toggles */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* Wi-Fi & Bluetooth Capsule with comfortable spacing */}
          <div className="bg-white/60 dark:bg-black/20 backdrop-blur-md rounded-2xl p-3 flex flex-col justify-around gap-3.5 border border-black/5 dark:border-white/5 shadow-sm">
            {/* Wi-Fi */}
            <div
              onClick={() => {
                soundEngine.playClick();
                setWifiEnabled(!wifiEnabled);
              }}
              className="flex items-center gap-2.5 cursor-pointer group p-1 -m-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  wifiEnabled ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30' : 'bg-gray-300 dark:bg-gray-700 text-gray-500'
                }`}
              >
                <Wifi size={15} />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold leading-tight text-[11px] sm:text-xs">Wi-Fi</span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                  {wifiEnabled ? 'Home_Fiber_5G' : 'Off'}
                </span>
              </div>
            </div>

            <div className="w-full h-[1px] bg-black/5 dark:bg-white/5" />

            {/* Bluetooth */}
            <div
              onClick={() => {
                soundEngine.playClick();
                setBluetoothEnabled(!bluetoothEnabled);
              }}
              className="flex items-center gap-2.5 cursor-pointer group p-1 -m-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  bluetoothEnabled ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30' : 'bg-gray-300 dark:bg-gray-700 text-gray-500'
                }`}
              >
                <Bluetooth size={15} />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold leading-tight text-[11px] sm:text-xs">Bluetooth</span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                  {bluetoothEnabled ? 'AirPods Pro' : 'Off'}
                </span>
              </div>
            </div>
          </div>

          {/* Right 2 Stacked Modules */}
          <div className="flex flex-col gap-2">
            {/* Dark Mode Tile */}
            <div
              onClick={() => {
                soundEngine.playClick();
                toggleTheme();
              }}
              className="bg-white/60 dark:bg-black/20 backdrop-blur-md rounded-xl p-2 flex items-center gap-2 border border-black/5 dark:border-white/5 cursor-pointer hover:bg-white/80 dark:hover:bg-black/30 transition-all flex-1"
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center ${
                  isDark ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700'
                }`}
              >
                {isDark ? <Moon size={14} /> : <Sun size={14} />}
              </div>
              <div className="flex flex-col">
                <span className="font-semibold leading-tight">
                  {isEs ? 'Modo Oscuro' : 'Dark Mode'}
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                  {isDark ? 'On' : 'Off'}
                </span>
              </div>
            </div>

            {/* Language Tile */}
            <div
              onClick={() => {
                soundEngine.playClick();
                setLanguage(isEs ? 'en' : 'es');
              }}
              className="bg-white/60 dark:bg-black/20 backdrop-blur-md rounded-xl p-2 flex items-center gap-2 border border-black/5 dark:border-white/5 cursor-pointer hover:bg-white/80 dark:hover:bg-black/30 transition-all flex-1"
            >
              <div className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-[10px]">
                {language.toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="font-semibold leading-tight">
                  {isEs ? 'Idioma' : 'Language'}
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                  {isEs ? 'Español' : 'English'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Display Brightness Slider */}
        <div className="bg-white/60 dark:bg-black/20 backdrop-blur-md rounded-xl p-2.5 mb-2 border border-black/5 dark:border-white/5">
          <div className="flex items-center justify-between mb-1.5 font-semibold text-[11px]">
            <span>{isEs ? 'Brillo de Pantalla' : 'Display'}</span>
            <span className="text-gray-500 dark:text-gray-400">{brightness}%</span>
          </div>
          <div className="relative flex items-center">
            <input
              type="range"
              min="20"
              max="100"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full h-5 rounded-full appearance-none bg-black/10 dark:bg-white/10 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Sound Volume Slider */}
        <div className="bg-white/60 dark:bg-black/20 backdrop-blur-md rounded-xl p-2.5 mb-2 border border-black/5 dark:border-white/5">
          <div className="flex items-center justify-between mb-1.5 font-semibold text-[11px]">
            <span className="flex items-center gap-1">
              <Volume2 size={13} />
              <span>{isEs ? 'Sonido' : 'Sound'}</span>
            </span>
            <span className="text-gray-500 dark:text-gray-400">{volume}%</span>
          </div>
          <div className="relative flex items-center">
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-5 rounded-full appearance-none bg-black/10 dark:bg-white/10 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Switch OS Quick Tile & Landing View */}
        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-black/5 dark:border-white/5">
          <button
            onClick={() => {
              onClose();
              openOSSwitcher();
            }}
            className="p-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:brightness-110"
          >
            <Sparkles size={13} />
            <span>{isEs ? 'Cambiar OS' : 'Switch OS'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              switchToLanding();
            }}
            className="p-2 rounded-xl bg-white/70 dark:bg-black/30 hover:bg-white/90 dark:hover:bg-black/50 font-semibold flex items-center justify-center gap-1.5 cursor-pointer border border-black/5 dark:border-white/5"
          >
            <Monitor size={13} />
            <span>{isEs ? 'Web Portfolio' : 'Landing'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MacOSControlCenter;

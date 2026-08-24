import React from 'react';
import { Mspaint } from '@react95/icons/Mspaint';
import { Wordpad } from '@react95/icons/Wordpad';
import { RecycleFilefolder } from '@react95/icons/RecycleFilefolder';
import { RecycleEmpty } from '@react95/icons/RecycleEmpty';
import { WindowsExplorer } from '@react95/icons/WindowsExplorer';
import { Mail } from '@react95/icons/Mail';
import { Help } from '@react95/icons/Help';
import { Logo } from '@react95/icons/Logo';
import { Unmute } from '@react95/icons/Unmute';
import { Mute } from '@react95/icons/Mute';
import { Ie } from '@react95/icons/Ie';
import { Settings } from '@react95/icons/Settings';
import { Runonce106 } from '@react95/icons/Runonce106';
import { Progman11 } from '@react95/icons/Progman11';
import { Wab321010 } from '@react95/icons/Wab321010';
import { Mmsys100 } from '@react95/icons/Mmsys100';
import { HtmlPage } from '@react95/icons/HtmlPage';

export interface Win98IconProps {
  name: string;
  size?: number | string;
  className?: string;
}

export const Win98Icon: React.FC<Win98IconProps> = ({
  name,
  size = 32,
  className = '',
}) => {
  const pixelSize = typeof size === 'number' ? `${size}px` : size;

  const renderIcon = () => {
    switch (name) {
      case 'paint':
        return <Mspaint style={{ width: pixelSize, height: pixelSize }} />;
      case 'doc':
      case 'notepad':
        return <Wordpad style={{ width: pixelSize, height: pixelSize }} />;
      case 'folder':
        return <Progman11 style={{ width: pixelSize, height: pixelSize }} />;
      case 'trash':
      case 'humour':
        return <RecycleEmpty style={{ width: pixelSize, height: pixelSize }} />;
      case 'about':
      case 'explorer':
        return <HtmlPage style={{ width: pixelSize, height: pixelSize }} />;
      case 'projects':
        return <RecycleFilefolder style={{ width: pixelSize, height: pixelSize }} />;
      case 'contact':
      case 'mail':
        return <Mail style={{ width: pixelSize, height: pixelSize }} />;
      case 'address_book':
        return <Wab321010 style={{ width: pixelSize, height: pixelSize }} />;
      case 'clippy':
      case 'help':
        return <Help style={{ width: pixelSize, height: pixelSize }} />;
      case 'logo':
        return <Logo style={{ width: pixelSize, height: pixelSize }} />;
      case 'speaker':
        return <Unmute style={{ width: pixelSize, height: pixelSize }} />;
      case 'mute':
        return <Mute style={{ width: pixelSize, height: pixelSize }} />;
      case 'ie':
        return <Ie style={{ width: pixelSize, height: pixelSize }} />;
      case 'settings':
        return <Settings style={{ width: pixelSize, height: pixelSize }} />;
      case 'restart':
        return <Runonce106 style={{ width: pixelSize, height: pixelSize }} />;
      case 'audio':
        return <Mmsys100 style={{ width: pixelSize, height: pixelSize }} />;
      default:
        return <WindowsExplorer style={{ width: pixelSize, height: pixelSize }} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ imageRendering: 'pixelated' }}
    >
      {renderIcon()}
    </span>
  );
};

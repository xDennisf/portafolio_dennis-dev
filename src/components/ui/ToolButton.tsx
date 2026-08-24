import React from 'react';
import { soundEngine } from '../../hooks/useSoundEffects';

interface ToolButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  tooltip?: string;
}

export const ToolButton: React.FC<ToolButtonProps> = ({
  active = false,
  icon,
  children,
  tooltip,
  onClick,
  className = '',
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playClick();
    if (onClick) onClick(e);
  };

  return (
    <button
      type="button"
      title={tooltip}
      onClick={handleClick}
      className={`px-1.5 py-0.5 text-xs font-sans flex items-center gap-1 cursor-pointer select-none transition-none ${
        active
          ? 'bg-[#c0c0c0] shadow-[inset_1px_1px_0px_#000,inset_-1px_-1px_0px_#fff]'
          : 'bg-[#c0c0c0] hover:bg-[#d4d0c8] active:shadow-[inset_1px_1px_0px_#000,inset_-1px_-1px_0px_#fff]'
      } ${className}`}
      {...props}
    >
      {icon && <span className="inline-flex items-center text-sm">{icon}</span>}
      {children && <span>{children}</span>}
    </button>
  );
};

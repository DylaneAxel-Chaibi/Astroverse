import React from 'react';
import { soundEngine } from '../audio/soundEngine';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'chip' | 'ghost';
  active?: boolean;
  pitch?: number;
}

export function Button({
  variant = 'chip',
  active = false,
  pitch = 660,
  onClick,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playClick(pitch);
    onClick?.(e);
  };

  const baseClass =
    variant === 'primary'
      ? 'btn-endurance btn-primary-hud'
      : variant === 'secondary'
        ? 'btn-endurance btn-secondary-hud'
        : variant === 'ghost'
          ? 'btn-ghost'
          : `chip ${active ? 'on' : ''}`;

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
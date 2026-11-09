'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';
import { Loader2 } from 'lucide-react';

export enum ButtonType {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  OUTLINE = 'outline',
}

interface AppButtonProps {
  text: string;
  onPressed?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  isLoading?: boolean;
  type?: ButtonType | `${ButtonType}`;
  buttonType?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  width?: string | number;
  className?: string;
  disabled?: boolean;
}

export function AppButton({
  text,
  onPressed,
  isLoading = false,
  type = ButtonType.PRIMARY,
  buttonType = 'button',
  icon,
  width,
  className,
  disabled = false,
}: AppButtonProps) {
  const isDisabled = isLoading || disabled;

  const baseStyles = 'px-6 py-3 rounded-lg font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2';
  
  const typeStyles = {
    [ButtonType.PRIMARY]: 'bg-primary-gold text-text-dark hover:bg-primary-gold/90 disabled:opacity-50 disabled:cursor-not-allowed',
    [ButtonType.SECONDARY]: 'bg-background-card text-text-primary border-2 border-primary-gold/30 hover:border-primary-gold/50 disabled:opacity-50 disabled:cursor-not-allowed',
    [ButtonType.OUTLINE]: 'bg-transparent text-text-primary border-2 border-primary-gold hover:bg-primary-gold/10 disabled:opacity-50 disabled:cursor-not-allowed',
  };

  const content = isLoading ? (
    <Loader2 className="w-5 h-5 animate-spin text-current" />
  ) : (
    <>
      {icon && <span>{icon}</span>}
      <span>{text}</span>
    </>
  );

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (buttonType === 'submit') {
      // Si es submit, dejar que el formulario maneje el evento
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    onPressed?.(e);
  };

  return (
    <button
      type={buttonType}
      onClick={handleClick}
      disabled={isDisabled}
      className={cn(baseStyles, typeStyles[type], className)}
      style={width ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}
    >
      {content}
    </button>
  );
}


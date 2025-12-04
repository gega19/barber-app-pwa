'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

interface AppCardProps {
  children: React.ReactNode;
  padding?: string;
  margin?: string;
  onClick?: () => void;
  backgroundColor?: string;
  borderRadius?: string;
  className?: string;
}

export function AppCard({
  children,
  padding = 'p-4',
  margin,
  onClick,
  backgroundColor,
  borderRadius = 'rounded-xl',
  className,
}: AppCardProps) {
  const baseStyles = cn(
    'bg-background-card border-2 border-primary-gold/30',
    padding,
    margin,
    borderRadius,
    onClick && 'cursor-pointer hover:border-primary-gold/50 transition-colors',
    className
  );

  const card = (
    <div className={baseStyles} style={{ backgroundColor }}>
      {children}
    </div>
  );

  if (onClick) {
    return (
      <div onClick={onClick} className="w-full">
        {card}
      </div>
    );
  }

  return card;
}



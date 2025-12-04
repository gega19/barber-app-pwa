'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

type BadgeType = 'primary' | 'success' | 'warning' | 'error' | 'secondary';

interface AppBadgeProps {
  text: string;
  type?: BadgeType;
  icon?: LucideIcon;
  className?: string;
}

const badgeStyles: Record<BadgeType, string> = {
  primary: 'bg-primary-gold/20 text-primary-gold border-primary-gold/30',
  success: 'bg-green-500/20 text-green-400 border-green-500/30',
  warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  error: 'bg-red-500/20 text-red-400 border-red-500/30',
  secondary: 'bg-text-secondary/20 text-text-secondary border-text-secondary/30',
};

export function AppBadge({ text, type = 'primary', icon: Icon, className }: AppBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border',
        badgeStyles[type],
        className
      )}
    >
      {Icon && <Icon className="w-3 h-3" />}
      <span>{text}</span>
    </div>
  );
}


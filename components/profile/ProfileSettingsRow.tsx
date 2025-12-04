'use client';

import { LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface ProfileSettingsRowProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  onTap: () => void;
  iconColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  iconBackgroundColor?: string;
}

export function ProfileSettingsRow({
  icon: Icon,
  title,
  subtitle,
  onTap,
  iconColor,
  titleColor,
  subtitleColor,
  iconBackgroundColor,
}: ProfileSettingsRowProps) {
  return (
    <button
      onClick={onTap}
      className="w-full py-3 flex items-center gap-4 hover:opacity-80 transition-opacity"
    >
      <div
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
          iconBackgroundColor || 'bg-primary-gold/20'
        )}
      >
        <Icon
          className={cn('w-5 h-5', iconColor || 'text-primary-gold')}
        />
      </div>
      <div className="flex-1 min-w-0 text-left">
        <p className={cn('text-base font-medium', titleColor || 'text-text-primary')}>
          {title}
        </p>
        <p className={cn('text-xs mt-0.5', subtitleColor || 'text-text-secondary')}>
          {subtitle}
        </p>
      </div>
      <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
    </button>
  );
}


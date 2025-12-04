'use client';

import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface TimeSlotProps {
  time: string;
  isSelected: boolean;
  onTap: () => void;
}

export function TimeSlot({ time, isSelected, onTap }: TimeSlotProps) {
  return (
    <button
      onClick={onTap}
      className={cn(
        'w-full py-3 px-4 rounded-lg border-2 transition-all',
        isSelected
          ? 'bg-primary-gold border-primary-gold'
          : 'bg-background-card-dark border-border-gold hover:border-primary-gold/50'
      )}
    >
      <div className="flex items-center justify-center gap-2">
        <Clock
          className={cn(
            'w-4 h-4',
            isSelected ? 'text-text-dark' : 'text-primary-gold'
          )}
        />
        <span
          className={cn(
            'text-sm font-semibold',
            isSelected ? 'text-text-dark' : 'text-text-primary'
          )}
        >
          {time}
        </span>
      </div>
    </button>
  );
}



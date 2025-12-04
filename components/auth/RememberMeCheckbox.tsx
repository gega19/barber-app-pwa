'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

interface RememberMeCheckboxProps {
  value: boolean;
  onChanged: (value: boolean) => void;
}

export function RememberMeCheckbox({
  value,
  onChanged,
}: RememberMeCheckboxProps) {
  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={() => onChanged(!value)}
        className="flex items-center gap-2"
      >
        <div
          className={cn(
            'w-6 h-6 rounded border-2 flex items-center justify-center transition-colors',
            value
              ? 'bg-primary-gold border-primary-gold'
              : 'bg-transparent border-primary-gold/30'
          )}
        >
          {value && (
            <svg
              className="w-4 h-4 text-text-dark"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span className="text-sm text-text-secondary">Recordar sesión</span>
      </button>
    </div>
  );
}


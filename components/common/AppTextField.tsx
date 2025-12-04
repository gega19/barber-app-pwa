'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

interface AppTextFieldProps {
  label?: string;
  hint?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  type?: 'text' | 'email' | 'password';
  keyboardType?: 'text' | 'email' | 'default';
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  maxLines?: number;
  enabled?: boolean;
  autoFocus?: boolean;
  autoComplete?: string;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

export function AppTextField({
  label,
  hint,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  keyboardType,
  prefixIcon,
  suffixIcon,
  maxLines = 1,
  enabled = true,
  autoFocus = false,
  autoComplete,
  onKeyDown,
  className,
}: AppTextFieldProps) {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <>
          <label className="block text-sm font-medium text-text-primary mb-2">
            {label}
          </label>
        </>
      )}
      <div className="relative">
        {prefixIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
            {prefixIcon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          placeholder={hint}
          disabled={!enabled}
          autoFocus={autoFocus}
          autoComplete={autoComplete}
          className={cn(
            'w-full px-4 py-3 bg-background-card-dark rounded-lg',
            'placeholder:text-text-secondary',
            'border-2 transition-colors',
            'focus:outline-none focus:ring-0',
            prefixIcon && 'pl-11',
            suffixIcon && 'pr-11',
            error
              ? 'border-error focus:border-error'
              : 'border-primary-gold/30 focus:border-primary-gold',
            !enabled && 'opacity-50 cursor-not-allowed'
          )}
          style={{ 
            color: '#E8E8E8', // textPrimary from Flutter
            backgroundColor: '#0F0F0F' // backgroundCardDark from Flutter
          }}
        />
        {suffixIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
            {suffixIcon}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-error">{error}</p>
      )}
    </div>
  );
}


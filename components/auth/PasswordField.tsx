'use client';

import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { AppTextField } from '../common/AppTextField';

interface PasswordFieldProps {
  label?: string;
  hint?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  enabled?: boolean;
  autoFocus?: boolean;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

export function PasswordField({
  label,
  hint = '••••••••',
  value,
  onChange,
  onBlur,
  error,
  enabled = true,
  autoFocus = false,
  onKeyDown,
  className,
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const toggleVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <AppTextField
      label={label}
      hint={hint}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      type={showPassword ? 'text' : 'password'}
      prefixIcon={<Lock size={20} />}
      suffixIcon={
        <button
          type="button"
          onClick={toggleVisibility}
          className="text-text-secondary hover:text-text-primary transition-colors"
          tabIndex={-1}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      }
      enabled={enabled}
      autoFocus={autoFocus}
      onKeyDown={onKeyDown}
      className={className}
    />
  );
}


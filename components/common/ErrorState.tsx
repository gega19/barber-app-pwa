'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';
import { AppButton } from './AppButton';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 min-h-[200px]">
      <AlertCircle className="w-16 h-16 text-error mb-4" />
      <p className="text-text-secondary text-center text-base mb-6">{message}</p>
      {onRetry && (
        <AppButton
          text="Reintentar"
          onPressed={onRetry}
          type="secondary"
        />
      )}
    </div>
  );
}



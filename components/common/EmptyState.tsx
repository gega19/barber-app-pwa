'use client';

import React from 'react';

interface EmptyStateProps {
  message: string;
  onRefresh?: () => void;
}

export function EmptyState({ message, onRefresh }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 min-h-[200px]">
      <p className="text-text-secondary text-center text-base">{message}</p>
      {onRefresh && (
        <button
          onClick={onRefresh}
          className="mt-4 text-primary-gold hover:text-primary-gold/80 transition-colors text-sm font-medium"
        >
          Actualizar
        </button>
      )}
    </div>
  );
}



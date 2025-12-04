'use client';

import React from 'react';
import { Settings } from 'lucide-react';

interface HomeFiltersRowProps {
  count: number;
  isBarberTab: boolean;
  onFiltersPressed: () => void;
}

export function HomeFiltersRow({
  count,
  isBarberTab,
  onFiltersPressed,
}: HomeFiltersRowProps) {
  return (
    <div className="flex items-center justify-between px-4 py-2">
      <p className="text-text-secondary text-xs">
        {count} {isBarberTab ? 'barberos encontrados' : 'barberías encontradas'}
      </p>
      <button
        onClick={onFiltersPressed}
        className="text-primary-gold hover:text-primary-gold/80 transition-colors p-2"
        aria-label="Filtros"
      >
        <Settings size={20} />
      </button>
    </div>
  );
}



'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

interface HomeTabsProps {
  activeTab: 'barbers' | 'workplaces';
  onTabChange: (tab: 'barbers' | 'workplaces') => void;
}

export function HomeTabs({ activeTab, onTabChange }: HomeTabsProps) {
  return (
    <div className="bg-background-card rounded-lg border-2 border-primary-gold/30 p-1 flex">
      <button
        onClick={() => onTabChange('barbers')}
        className={cn(
          'flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all',
          activeTab === 'barbers'
            ? 'bg-primary-gold text-text-dark'
            : 'text-text-secondary hover:text-text-primary'
        )}
      >
        Barberos
      </button>
      <button
        onClick={() => onTabChange('workplaces')}
        className={cn(
          'flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all',
          activeTab === 'workplaces'
            ? 'bg-primary-gold text-text-dark'
            : 'text-text-secondary hover:text-text-primary'
        )}
      >
        Barberías
      </button>
    </div>
  );
}



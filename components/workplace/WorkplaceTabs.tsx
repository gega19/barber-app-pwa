'use client';

import { useState } from 'react';
import { Image, Users, Info, Star } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface WorkplaceTabsProps {
  activeTab: number;
  onTabChange: (index: number) => void;
}

const tabs = [
  { icon: Image, label: 'Multimedia' },
  { icon: Users, label: 'Barberos' },
  { icon: Info, label: 'Info' },
  { icon: Star, label: 'Reseñas' },
];

export function WorkplaceTabs({ activeTab, onTabChange }: WorkplaceTabsProps) {
  return (
    <div className="bg-background-card-dark rounded-t-xl border-2 border-primary-gold/30">
      <div className="flex">
        {tabs.map((tab, index) => {
          const Icon = tab.icon;
          const isActive = activeTab === index;
          
          return (
            <button
              key={tab.label}
              onClick={() => onTabChange(index)}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 transition-all',
                isActive
                  ? 'bg-primary-gold text-text-dark'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <Icon size={20} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


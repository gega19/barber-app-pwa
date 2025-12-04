'use client';

import { Image, Info, Star } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface BarberTabsProps {
  activeTab: number;
  onTabChange: (index: number) => void;
}

const tabs = [
  { icon: Image, label: 'Portfolio' },
  { icon: Info, label: 'Info' },
  { icon: Star, label: 'Reseñas' },
];

export function BarberTabs({ activeTab, onTabChange }: BarberTabsProps) {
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
                'flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 transition-all rounded-t-lg',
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




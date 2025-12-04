'use client';

import { MapPin } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';

interface BarberLocationCardProps {
  location: string;
}

export function BarberLocationCard({ location }: BarberLocationCardProps) {
  return (
    <AppCard padding="p-4">
      <div className="flex items-start gap-3">
        <MapPin className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-xs text-text-secondary mb-1">Ubicación</p>
          <p className="text-base font-medium text-text-primary">
            {location}
          </p>
        </div>
      </div>
    </AppCard>
  );
}




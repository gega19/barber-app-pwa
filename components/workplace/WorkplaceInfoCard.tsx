'use client';

import { MapPin } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';

interface WorkplaceInfoCardProps {
  address: string;
}

export function WorkplaceInfoCard({ address }: WorkplaceInfoCardProps) {
  return (
    <AppCard padding="p-4" className="w-full">
      <div className="flex items-start gap-3">
        <MapPin className="w-6 h-6 text-primary-gold flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs text-text-secondary mb-1">Dirección</p>
          <p className="text-sm font-semibold text-text-primary line-clamp-2">
            {address}
          </p>
        </div>
      </div>
    </AppCard>
  );
}


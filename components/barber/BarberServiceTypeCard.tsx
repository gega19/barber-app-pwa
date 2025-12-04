'use client';

import { Wrench } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';
import { getServiceTypeLabel } from '@/lib/utils/barberUtils';

interface BarberServiceTypeCardProps {
  serviceType: string | null | undefined;
}

export function BarberServiceTypeCard({ serviceType }: BarberServiceTypeCardProps) {
  if (!serviceType) return null;

  return (
    <AppCard padding="p-4">
      <div className="flex items-start gap-3">
        <Wrench className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-xs text-text-secondary mb-1">Tipo de Servicio</p>
          <p className="text-base font-medium text-text-primary">
            {getServiceTypeLabel(serviceType)}
          </p>
        </div>
      </div>
    </AppCard>
  );
}




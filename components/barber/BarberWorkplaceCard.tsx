'use client';

import { useRouter } from 'next/navigation';
import { Store, Wrench } from 'lucide-react';
import { Workplace } from '@/lib/api/endpoints';
import { getServiceTypeLabel } from '@/lib/utils/barberUtils';
import { AppCard } from '@/components/common/AppCard';

interface BarberWorkplaceCardProps {
  workplace: Workplace | null;
  serviceType?: string | null;
}

export function BarberWorkplaceCard({ workplace, serviceType }: BarberWorkplaceCardProps) {
  const router = useRouter();

  if (!workplace && !serviceType) {
    return null;
  }

  const handleWorkplaceClick = () => {
    if (workplace) {
      router.push(`/workplace/${workplace.id}`);
    }
  };

  return (
    <AppCard padding="p-4" className={workplace ? 'cursor-pointer hover:bg-background-card-dark transition-colors' : ''} onClick={workplace ? handleWorkplaceClick : undefined}>
      {workplace && (
        <>
          <div className="flex items-start gap-3 mb-4">
            <Store className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs text-text-secondary mb-1">Barbería</p>
              <p className="text-base font-semibold text-text-primary">
                {workplace.name}
              </p>
              {workplace.address && (
                <p className="text-sm text-text-secondary mt-1">
                  {workplace.address}
                </p>
              )}
            </div>
          </div>
          {serviceType && <div className="h-px bg-primary-gold/30 my-3" />}
        </>
      )}

      {serviceType && (
        <div className="flex items-start gap-3">
          <Wrench className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-xs text-text-secondary mb-1">Tipo de Servicio</p>
            <p className="text-base font-medium text-text-primary">
              {getServiceTypeLabel(serviceType)}
            </p>
          </div>
        </div>
      )}
    </AppCard>
  );
}




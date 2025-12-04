'use client';

import { Scissors } from 'lucide-react';
import { Service, Promotion } from '@/lib/api/endpoints';
import { ServiceCard } from './ServiceCard';
import { PromotionBanner } from './PromotionBanner';
import { LoadingList } from '@/components/common/LoadingList';

interface ServiceSelectionStepProps {
  services: Service[];
  loadingServices: boolean;
  selectedServiceId: string | null;
  activePromotion?: Promotion | null;
  onServiceSelected: (serviceId: string) => void;
}

export function ServiceSelectionStep({
  services,
  loadingServices,
  selectedServiceId,
  activePromotion,
  onServiceSelected,
}: ServiceSelectionStepProps) {
  if (loadingServices) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Selecciona un servicio
        </h2>
        <p className="text-sm text-text-secondary mb-6">
          Elige el servicio que deseas reservar
        </p>
        <LoadingList count={3} />
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Scissors className="w-16 h-16 text-text-secondary/50 mb-4" />
        <p className="text-base text-text-secondary">
          No hay servicios disponibles
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-text-primary mb-2">
        Selecciona un servicio
      </h2>
      <p className="text-sm text-text-secondary mb-6">
        Elige el servicio que deseas reservar
      </p>
      {activePromotion && (
        <PromotionBanner promotion={activePromotion} />
      )}
      <div>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSelected={selectedServiceId === service.id}
            activePromotion={activePromotion}
            onTap={() => onServiceSelected(service.id)}
          />
        ))}
      </div>
    </div>
  );
}



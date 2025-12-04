'use client';

import { Service } from '@/lib/api/endpoints';
import { BarberServiceCard } from './BarberServiceCard';
import { LoadingList } from '@/components/common/LoadingList';

interface BarberServicesListProps {
  services: Service[];
  loading: boolean;
}

export function BarberServicesList({ services, loading }: BarberServicesListProps) {
  if (loading) {
    return (
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-3">Servicios</h2>
        <LoadingList count={3} itemHeight={100} />
      </div>
    );
  }

  if (services.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-text-primary mb-3">Servicios</h2>
      <div>
        {services.map((service) => (
          <BarberServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}




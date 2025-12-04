'use client';

import { CheckCircle2 } from 'lucide-react';
import { Service } from '@/lib/api/endpoints';

interface BarberServiceCardProps {
  service: Service;
}

export function BarberServiceCard({ service }: BarberServiceCardProps) {
  return (
    <div className="mb-3 p-4 rounded-xl bg-background-card-dark border-2 border-primary-gold/30">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-base font-semibold text-text-primary flex-1">
          {service.name}
        </h3>
        <span className="text-lg font-bold text-primary-gold ml-2">
          ${service.price.toFixed(2)}
        </span>
      </div>

      {service.description && (
        <p className="text-sm text-text-secondary mb-2">
          {service.description}
        </p>
      )}

      {service.includes && (
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary-gold flex-shrink-0 mt-0.5" />
          <p className="text-xs text-text-secondary">
            Incluye: {service.includes}
          </p>
        </div>
      )}
    </div>
  );
}




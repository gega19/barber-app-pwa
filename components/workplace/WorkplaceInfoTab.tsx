'use client';

import { MapPin, MapPin as CityIcon, Star } from 'lucide-react';
import { Workplace } from '@/lib/api/endpoints';
import { formatRating } from '@/lib/utils/workplaceUtils';

interface WorkplaceInfoTabProps {
  workplace: Workplace;
}

export function WorkplaceInfoTab({ workplace }: WorkplaceInfoTabProps) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-text-primary mb-4">Información General</h2>
      
      <div className="space-y-4">
        {workplace.address && (
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-secondary mb-1">Dirección</p>
              <p className="text-base font-medium text-text-primary">{workplace.address}</p>
            </div>
          </div>
        )}

        {workplace.city && (
          <div className="flex items-start gap-3">
            <CityIcon className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-secondary mb-1">Ciudad</p>
              <p className="text-base font-medium text-text-primary">{workplace.city}</p>
            </div>
          </div>
        )}

        <div className="flex items-start gap-3">
          <Star className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-text-secondary mb-1">Calificación</p>
            <p className="text-base font-medium text-text-primary">
              {formatRating(workplace)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


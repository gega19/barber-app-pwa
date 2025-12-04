'use client';

import { MapPin, Briefcase, Tag } from 'lucide-react';
import { Barber } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';

interface BarberInfoTabProps {
  barber: Barber;
}

export function BarberInfoTab({ barber }: BarberInfoTabProps) {
  return (
    <div className="p-4 space-y-3">
      <h3 className="text-lg font-bold text-text-primary mb-4">Información General</h3>

      {barber.location && (
        <AppCard padding="p-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs text-text-secondary mb-1">Ubicación</p>
              <p className="text-base font-medium text-text-primary">
                {barber.location}
              </p>
            </div>
          </div>
        </AppCard>
      )}

      {barber.experienceYears !== undefined && (
        <AppCard padding="p-4">
          <div className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs text-text-secondary mb-1">Experiencia</p>
              <p className="text-base font-medium text-text-primary">
                {barber.experienceYears} años
              </p>
            </div>
          </div>
        </AppCard>
      )}

      {barber.specialty && (
        <AppCard padding="p-4">
          <div className="flex items-start gap-3">
            <Tag className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs text-text-secondary mb-1">Especialidad</p>
              <p className="text-base font-medium text-text-primary">
                {barber.specialty}
              </p>
            </div>
          </div>
        </AppCard>
      )}
    </div>
  );
}




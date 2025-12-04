'use client';

import { Briefcase } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';

interface BarberExperienceCardProps {
  experience: number;
}

export function BarberExperienceCard({ experience }: BarberExperienceCardProps) {
  return (
    <AppCard padding="p-4">
      <div className="flex items-center gap-3">
        <Briefcase className="w-5 h-5 text-primary-gold flex-shrink-0" />
        <span className="text-sm text-text-secondary">Experiencia</span>
        <span className="text-base font-semibold text-text-primary">
          {experience} años
        </span>
      </div>
    </AppCard>
  );
}




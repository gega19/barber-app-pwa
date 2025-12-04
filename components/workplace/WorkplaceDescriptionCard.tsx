'use client';

import { AppCard } from '@/components/common/AppCard';

interface WorkplaceDescriptionCardProps {
  description: string;
}

export function WorkplaceDescriptionCard({ description }: WorkplaceDescriptionCardProps) {
  return (
    <AppCard padding="p-4" className="w-full">
      <h2 className="text-lg font-bold text-text-primary mb-2">Descripción</h2>
      <p className="text-sm text-text-secondary leading-relaxed">
        {description}
      </p>
    </AppCard>
  );
}


'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Star, Store, ChevronRight } from 'lucide-react';
import { Workplace, buildImageUrl } from '@/lib/api/endpoints';
import { AppCard } from '../common/AppCard';

interface WorkplaceCardProps {
  workplace: Workplace;
}

export function WorkplaceCard({ workplace }: WorkplaceCardProps) {
  const router = useRouter();
  const imageUrl = buildImageUrl(workplace.image);

  const handleClick = () => {
    router.push(`/workplace/${workplace.id}`);
  };

  return (
    <AppCard
      onClick={handleClick}
      padding="p-4"
      margin="mb-4"
    >
      <div className="flex items-center gap-4">
        {/* Imagen/Icono */}
        <div className="w-16 h-16 rounded-xl bg-primary-gold/20 flex-shrink-0 flex items-center justify-center overflow-hidden">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={workplace.name}
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          ) : (
            <Store size={32} className="text-primary-gold" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-text-primary mb-1">
            {workplace.name}
          </h3>
          {workplace.city && (
            <p className="text-sm text-text-secondary mb-2">{workplace.city}</p>
          )}
          <div className="flex items-center gap-2">
            <Star size={16} className="text-primary-gold fill-primary-gold" />
            <span className="text-sm font-semibold text-text-primary">
              {workplace.rating.toFixed(1)}
            </span>
            <span className="text-xs text-text-secondary">
              ({workplace.reviews} reseñas)
            </span>
          </div>
        </div>

        {/* Chevron */}
        <ChevronRight size={20} className="text-text-secondary flex-shrink-0" />
      </div>
    </AppCard>
  );
}

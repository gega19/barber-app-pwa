'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Star, MapPin } from 'lucide-react';
import { Barber } from '@/lib/api/endpoints';
import { AppCard } from '../common/AppCard';
import { AppAvatar } from '../common/AppAvatar';

interface BarberCardProps {
  barber: Barber;
}

export function BarberCard({ barber }: BarberCardProps) {
  const router = useRouter();
  const specialty = barber.specialty || barber.specialties?.[0] || 'Barbero';
  const location = barber.location || 'Ubicación no disponible';
  const distance = barber.distance || '';

  const handleClick = () => {
    router.push(`/barber/${barber.id}`);
  };

  return (
    <AppCard
      onClick={handleClick}
      padding="p-4"
      margin="mb-4"
      className="animate-fade-in"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <AppAvatar
            imageUrl={barber.image || barber.avatar}
            name={barber.name}
            avatarSeed={barber.avatarSeed}
            size={80}
          />
          {barber.rating >= 4.8 && (
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary-gold flex items-center justify-center border-2 border-background-card">
              <Star size={14} className="text-text-dark fill-text-dark" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="mb-2">
            <h3 className="text-lg font-semibold text-text-primary mb-1">
              {barber.name}
            </h3>
            <p className="text-sm text-text-secondary">{specialty}</p>
          </div>

          <div className="space-y-1">
            {/* Rating & Location */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-primary-gold fill-primary-gold" />
                <span className="text-sm font-semibold text-text-primary">
                  {barber.rating.toFixed(1)}
                </span>
                <span className="text-sm text-text-secondary">
                  ({barber.reviews})
                </span>
              </div>
              {distance && (
                <div className="flex items-center gap-1">
                  <MapPin size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{distance}</span>
                </div>
              )}
            </div>

            {/* Location text */}
            <p className="text-xs text-text-secondary">{location}</p>
          </div>
        </div>
      </div>
    </AppCard>
  );
}

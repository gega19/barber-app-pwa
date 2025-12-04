'use client';

import { useRouter } from 'next/navigation';
import { Star, ChevronRight, Users } from 'lucide-react';
import { Barber } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';

interface WorkplaceBarbersListProps {
  barbers: Barber[];
  isLoading?: boolean;
}

export function WorkplaceBarbersList({ barbers, isLoading }: WorkplaceBarbersListProps) {
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 bg-background-card-dark rounded-xl animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (barbers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <Users className="w-16 h-16 text-text-secondary/50 mb-4" />
        <p className="text-text-secondary text-center">No hay barberos disponibles</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3">
      {barbers.map((barber) => (
        <AppCard
          key={barber.id}
          onClick={() => router.push(`/barber/${barber.id}`)}
          padding="p-4"
          className="w-full"
        >
          <div className="flex items-center gap-4">
            <AppAvatar
              imageUrl={barber.image || barber.avatar}
              name={barber.name}
              avatarSeed={barber.avatarSeed || barber.name}
              size={56}
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold text-text-primary mb-1 truncate">
                {barber.name}
              </h3>
              <p className="text-sm text-text-secondary mb-2">
                {barber.specialty || barber.specialties?.[0] || 'Barbero'}
              </p>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-primary-gold" />
                <span className="text-sm font-semibold text-text-primary">
                  {barber.rating.toFixed(1)}
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
          </div>
        </AppCard>
      ))}
    </div>
  );
}


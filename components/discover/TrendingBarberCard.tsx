'use client';

import { useRouter } from 'next/navigation';
import { Star, TrendingUp } from 'lucide-react';
import { Barber } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';
import { AppBadge } from '@/components/common/AppBadge';

interface TrendingBarberCardProps {
  barber: Barber;
  position: number;
}

export function TrendingBarberCard({ barber, position }: TrendingBarberCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/barber/${barber.id}`);
  };

  // Calculate trend percentage (mock for now - would need backend data)
  const trendPercentage = Math.round((barber.rating - 4.0) * 10);

  return (
    <div className="px-4 py-1">
      <AppCard
        onClick={handleClick}
        padding="p-4"
        className="w-full"
      >
        <div className="flex items-center gap-4">
          {/* Avatar with position badge */}
          <div className="relative flex-shrink-0">
            <AppAvatar
              imageUrl={barber.image || barber.avatar}
              name={barber.name}
              avatarSeed={barber.avatarSeed}
              size={56}
            />
            {/* Position badge */}
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary-gold rounded-full flex items-center justify-center border-2 border-background-dark">
              <span className="text-xs font-bold text-text-dark">
                {position}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-text-primary mb-1 truncate">
              {barber.name}
            </h3>
            <p className="text-sm text-text-secondary mb-2">
              {barber.specialty || barber.specialties?.[0] || 'Barbero'}
            </p>
            <AppBadge
              text={`+${trendPercentage}% esta semana`}
              type="success"
              icon={TrendingUp}
            />
          </div>

          {/* Rating */}
          <div className="flex flex-col items-center flex-shrink-0">
            <Star className="w-5 h-5 text-primary-gold mb-1" />
            <span className="text-base font-bold text-primary-gold">
              {barber.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </AppCard>
    </div>
  );
}


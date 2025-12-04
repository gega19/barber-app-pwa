'use client';

import { UserStats } from '@/lib/api/endpoints';
import { formatStatValue, formatCurrency } from '@/lib/utils/profileUtils';
import { AppCard } from '@/components/common/AppCard';

interface ProfileStatsCardProps {
  stats: UserStats | undefined;
  isBarber: boolean;
  isLoading?: boolean;
}

export function ProfileStatsCard({ stats, isBarber, isLoading }: ProfileStatsCardProps) {
  if (isLoading) {
    return (
      <div className="px-4 pb-4">
        <AppCard padding="p-4" className="w-full">
          <div className="flex items-center justify-around">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="h-5 w-10 bg-background-card-dark rounded animate-pulse" />
                <div className="h-3 w-16 bg-background-card-dark rounded animate-pulse" />
              </div>
            ))}
          </div>
        </AppCard>
      </div>
    );
  }

  if (isBarber) {
    return (
      <div className="px-4 pb-4">
        <AppCard padding="p-4" className="w-full">
          <div className="flex items-center justify-around">
            <div className="flex flex-col items-center">
              <p className="text-xl font-bold text-text-primary">
                {formatStatValue(stats?.totalAppointments)}
              </p>
              <p className="text-xs text-text-secondary mt-1">Citas</p>
            </div>
            <div className="w-px h-10 bg-primary-gold/30" />
            <div className="flex flex-col items-center">
              <p className="text-xl font-bold text-text-primary">
                {formatStatValue(stats?.rating)}
              </p>
              <p className="text-xs text-text-secondary mt-1">Puntuación</p>
            </div>
            <div className="w-px h-10 bg-primary-gold/30" />
            <div className="flex flex-col items-center">
              <p className="text-xl font-bold text-text-primary">
                {formatStatValue(stats?.uniqueClients)}
              </p>
              <p className="text-xs text-text-secondary mt-1">Clientes</p>
            </div>
          </div>
        </AppCard>
      </div>
    );
  }

  // Client stats
  return (
    <div className="px-4 pb-4">
      <AppCard padding="p-4" className="w-full">
        <div className="flex items-center justify-around">
          <div className="flex flex-col items-center">
            <p className="text-xl font-bold text-text-primary">
              {formatStatValue(stats?.totalAppointments)}
            </p>
            <p className="text-xs text-text-secondary mt-1">Citas</p>
          </div>
          <div className="w-px h-10 bg-primary-gold/30" />
          <div className="flex flex-col items-center">
            <p className="text-xl font-bold text-text-primary">
              {formatCurrency(stats?.totalSpent)}
            </p>
            <p className="text-xs text-text-secondary mt-1">Gastado</p>
          </div>
          <div className="w-px h-10 bg-primary-gold/30" />
          <div className="flex flex-col items-center">
            <p className="text-xl font-bold text-text-primary">
              {formatStatValue(stats?.uniqueBarbers)}
            </p>
            <p className="text-xs text-text-secondary mt-1">Barberos</p>
          </div>
        </div>
      </AppCard>
    </div>
  );
}


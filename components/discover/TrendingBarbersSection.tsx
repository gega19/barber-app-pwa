'use client';

import { useRouter } from 'next/navigation';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { useBarbers } from '@/lib/hooks/useBarbers';
import { TrendingBarberCard } from './TrendingBarberCard';
import { TrendingBarberSkeleton } from './TrendingBarberSkeleton';

export function TrendingBarbersSection() {
  const router = useRouter();
  const { data: barbers = [], isLoading } = useBarbers();

  // Hide section if no barbers
  if (!isLoading && barbers.length === 0) {
    return null;
  }

  const trending = barbers.slice(0, 3);
  const hasMore = barbers.length > 3;

  return (
    <div className="space-y-0">
      {/* Section header */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <TrendingUp className="w-6 h-6 text-primary-gold flex-shrink-0" />
          <h2 className="text-xl font-semibold text-text-primary truncate">
            Barberos en Tendencia
          </h2>
        </div>
        {hasMore && (
          <button
            onClick={() => router.push('/barbers')}
            className="flex-shrink-0 p-1 text-primary-gold hover:text-primary-gold/80 transition-colors"
            aria-label="Ver más barberos"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* List */}
      {isLoading ? (
        <>
          <TrendingBarberSkeleton />
          <TrendingBarberSkeleton />
          <TrendingBarberSkeleton />
        </>
      ) : (
        trending.map((barber, index) => (
          <TrendingBarberCard key={barber.id} barber={barber} position={index + 1} />
        ))
      )}

      <div className="h-2" />
    </div>
  );
}


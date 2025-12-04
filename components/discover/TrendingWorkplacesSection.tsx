'use client';

import { useRouter } from 'next/navigation';
import { Store, ArrowRight } from 'lucide-react';
import { useWorkplaces } from '@/lib/hooks/useWorkplaces';
import { TrendingWorkplaceCard } from './TrendingWorkplaceCard';
import { TrendingWorkplaceSkeleton } from './TrendingWorkplaceSkeleton';

export function TrendingWorkplacesSection() {
  const router = useRouter();
  const { data: workplaces = [], isLoading } = useWorkplaces();

  // Hide section if no workplaces
  if (!isLoading && workplaces.length === 0) {
    return null;
  }

  const trending = workplaces.slice(0, 3);
  const hasMore = workplaces.length > 3;

  return (
    <div className="space-y-0">
      {/* Section header */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Store className="w-6 h-6 text-primary-gold flex-shrink-0" />
          <h2 className="text-xl font-semibold text-text-primary truncate">
            Barberías en Tendencia
          </h2>
        </div>
        {hasMore && (
          <button
            onClick={() => router.push('/workplaces')}
            className="flex-shrink-0 p-1 text-primary-gold hover:text-primary-gold/80 transition-colors"
            aria-label="Ver más barberías"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* List */}
      {isLoading ? (
        <>
          <TrendingWorkplaceSkeleton />
          <TrendingWorkplaceSkeleton />
          <TrendingWorkplaceSkeleton />
        </>
      ) : (
        trending.map((workplace) => (
          <TrendingWorkplaceCard key={workplace.id} workplace={workplace} />
        ))
      )}

      <div className="h-2" />
    </div>
  );
}


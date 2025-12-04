'use client';

import { useRouter } from 'next/navigation';
import { Tag, ArrowRight } from 'lucide-react';
import { usePromotions } from '@/lib/hooks/usePromotions';
import { PromotionCard } from './PromotionCard';
import { PromotionCardSkeleton } from './PromotionCardSkeleton';
import { ErrorState } from '../common/ErrorState';

export function PromotionsSection() {
  const router = useRouter();
  const { data: promotions = [], isLoading, error, refetch } = usePromotions();

  // Show error state
  if (error) {
    return (
      <div className="px-4 py-6">
        <ErrorState
          message="Error al cargar las promociones"
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  // Hide section if no promotions
  if (!isLoading && promotions.length === 0) {
    return null;
  }

  const trendingPromotions = promotions.slice(0, 3);
  const hasMore = promotions.length > 3;

  return (
    <div className="space-y-0">
      {/* Section header */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Tag className="w-6 h-6 text-primary-gold flex-shrink-0" />
          <h2 className="text-xl font-semibold text-text-primary truncate">
            Promociones Especiales
          </h2>
        </div>
        {hasMore && (
          <button
            onClick={() => router.push('/promotions')}
            className="flex-shrink-0 p-1 text-primary-gold hover:text-primary-gold/80 transition-colors"
            aria-label="Ver más promociones"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* List */}
      {isLoading ? (
        <>
          <PromotionCardSkeleton />
          <PromotionCardSkeleton />
          <PromotionCardSkeleton />
        </>
      ) : (
        trendingPromotions.map((promotion) => (
          <PromotionCard key={promotion.id} promotion={promotion} />
        ))
      )}

      <div className="h-2" />
    </div>
  );
}


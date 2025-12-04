import { AppCard } from '@/components/common/AppCard';

export function PromotionCardSkeleton() {
  return (
    <div className="px-4 pb-2 first:pt-0">
      <AppCard padding="p-4" className="w-full">
        <div className="space-y-2">
          {/* Header skeleton */}
          <div className="flex items-start justify-between gap-2">
            <div className="h-5 bg-background-card-dark rounded animate-pulse flex-1" />
            <div className="h-6 w-16 bg-background-card-dark rounded animate-pulse" />
          </div>

          {/* Description skeleton */}
          <div className="space-y-1">
            <div className="h-3 bg-background-card-dark rounded animate-pulse w-full" />
            <div className="h-3 bg-background-card-dark rounded animate-pulse w-4/5" />
          </div>

          {/* Barber info skeleton */}
          <div className="h-3 bg-background-card-dark rounded animate-pulse w-32" />

          {/* Code and validity skeleton */}
          <div className="pt-2 space-y-2">
            <div className="p-3 bg-background-card-dark rounded-lg border-2 border-primary-gold/30">
              <div className="h-5 bg-background-card-dark/50 rounded animate-pulse w-24 mx-auto" />
            </div>
            <div className="h-3 bg-background-card-dark rounded animate-pulse w-40" />
          </div>
        </div>
      </AppCard>
    </div>
  );
}


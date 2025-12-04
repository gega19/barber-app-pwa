import { AppCard } from '@/components/common/AppCard';

export function TrendingWorkplaceSkeleton() {
  return (
    <div className="px-4 py-1">
      <AppCard padding="p-4" className="w-full">
        <div className="flex items-center gap-4">
          {/* Image skeleton */}
          <div className="w-14 h-14 rounded-xl bg-background-card-dark animate-pulse flex-shrink-0" />

          {/* Content skeleton */}
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-background-card-dark rounded animate-pulse w-3/4" />
            <div className="h-3 bg-background-card-dark rounded animate-pulse w-1/2" />
            <div className="h-3 bg-background-card-dark rounded animate-pulse w-2/3" />
          </div>

          {/* Chevron skeleton */}
          <div className="w-5 h-5 bg-background-card-dark rounded animate-pulse flex-shrink-0" />
        </div>
      </AppCard>
    </div>
  );
}


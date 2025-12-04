import { AppCard } from '@/components/common/AppCard';

export function TrendingBarberSkeleton() {
  return (
    <div className="px-4 py-1">
      <AppCard padding="p-4" className="w-full">
        <div className="flex items-center gap-4">
          {/* Avatar skeleton */}
          <div className="relative flex-shrink-0">
            <div className="w-14 h-14 rounded-full bg-background-card-dark animate-pulse" />
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-background-card-dark rounded-full animate-pulse" />
          </div>

          {/* Content skeleton */}
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-background-card-dark rounded animate-pulse w-3/4" />
            <div className="h-3 bg-background-card-dark rounded animate-pulse w-1/2" />
            <div className="h-6 bg-background-card-dark rounded animate-pulse w-24" />
          </div>

          {/* Rating skeleton */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="w-5 h-5 bg-background-card-dark rounded animate-pulse" />
            <div className="h-4 w-8 bg-background-card-dark rounded animate-pulse" />
          </div>
        </div>
      </AppCard>
    </div>
  );
}


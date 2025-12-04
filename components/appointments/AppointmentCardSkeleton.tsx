import { AppCard } from '@/components/common/AppCard';

export function AppointmentCardSkeleton() {
  return (
    <div className="px-4 pb-4">
      <AppCard padding="p-4" className="w-full">
        <div className="flex items-start gap-4">
          {/* Avatar skeleton */}
          <div className="w-16 h-16 rounded-full bg-background-card-dark animate-pulse flex-shrink-0" />

          {/* Content skeleton */}
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="h-5 bg-background-card-dark rounded animate-pulse w-32" />
              <div className="h-6 w-20 bg-background-card-dark rounded animate-pulse" />
            </div>
            <div className="h-4 bg-background-card-dark rounded animate-pulse w-24" />
            <div className="space-y-2">
              <div className="h-4 bg-background-card-dark rounded animate-pulse w-full" />
              <div className="h-4 bg-background-card-dark rounded animate-pulse w-3/4" />
              <div className="h-4 bg-background-card-dark rounded animate-pulse w-1/2" />
            </div>
          </div>
        </div>
      </AppCard>
    </div>
  );
}


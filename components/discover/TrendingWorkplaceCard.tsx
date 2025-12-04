'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Store, ChevronRight } from 'lucide-react';
import { Workplace } from '@/lib/api/endpoints';
import { buildImageUrl } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';

interface TrendingWorkplaceCardProps {
  workplace: Workplace;
}

export function TrendingWorkplaceCard({ workplace }: TrendingWorkplaceCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/workplace/${workplace.id}`);
  };

  const imageUrl = workplace.image ? buildImageUrl(workplace.image) : null;

  return (
    <div className="px-4 py-1">
      <AppCard
        onClick={handleClick}
        padding="p-4"
        className="w-full"
      >
        <div className="flex items-center gap-4">
          {/* Image */}
          <div className="w-14 h-14 rounded-xl bg-primary-gold/20 flex-shrink-0 flex items-center justify-center overflow-hidden">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={workplace.name}
                width={56}
                height={56}
                className="object-cover w-full h-full"
              />
            ) : (
              <Store className="w-7 h-7 text-primary-gold" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-text-primary mb-1 truncate">
              {workplace.name}
            </h3>
            {workplace.city && (
              <p className="text-sm text-text-secondary mb-1">
                {workplace.city}
              </p>
            )}
            {workplace.address && (
              <p className="text-xs text-text-secondary truncate">
                {workplace.address}
              </p>
            )}
          </div>

          {/* Chevron */}
          <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
        </div>
      </AppCard>
    </div>
  );
}


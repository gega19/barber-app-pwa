'use client';

import { useRouter } from 'next/navigation';
import { Clock, User } from 'lucide-react';
import { Promotion } from '@/lib/api/endpoints';
import { formatDiscount, formatValidUntil } from '@/lib/utils/promotionUtils';
import { AppCard } from '@/components/common/AppCard';
import { AppBadge } from '@/components/common/AppBadge';

interface PromotionCardProps {
  promotion: Promotion;
}

export function PromotionCard({ promotion }: PromotionCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (promotion.barber) {
      router.push(`/barber/${promotion.barber.id}`);
    }
  };

  const discountText = formatDiscount(promotion);
  const validUntilText = formatValidUntil(promotion.validUntil);

  return (
    <div className="px-4 pb-2 first:pt-0">
      <AppCard
        onClick={promotion.barber ? handleClick : undefined}
        padding="p-4"
        className="w-full"
      >
        <div className="space-y-2">
          {/* Header with title and badge */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-primary-gold flex-1">
              {promotion.title}
            </h3>
            {discountText ? (
              <AppBadge text={discountText} type="success" />
            ) : (
              <AppBadge text="Activa" type="primary" />
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-text-secondary">
            {promotion.description}
          </p>

          {/* Barber info */}
          {promotion.barber && (
            <div className="flex items-center gap-1 text-xs text-text-secondary">
              <User className="w-3.5 h-3.5" />
              <span>Válido con {promotion.barber.name}</span>
            </div>
          )}

          {/* Code and validity */}
          <div className="pt-2 space-y-2">
            {/* Code */}
            <div className="p-3 bg-background-card-dark rounded-lg border-2 border-primary-gold">
              <p className="text-base font-bold text-primary-gold tracking-wider text-center">
                {promotion.code}
              </p>
            </div>

            {/* Validity date */}
            <div className="flex items-center gap-1 text-xs text-text-secondary">
              <Clock className="w-4 h-4" />
              <span>Válido hasta {validUntilText}</span>
            </div>
          </div>
        </div>
      </AppCard>
    </div>
  );
}


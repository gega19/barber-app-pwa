'use client';

import { Clock } from 'lucide-react';
import { Promotion } from '@/lib/api/endpoints';
import { formatDiscount, formatValidUntil } from '@/lib/utils/promotionUtils';

interface BarberPromotionCardProps {
  promotion: Promotion;
}

export function BarberPromotionCard({ promotion }: BarberPromotionCardProps) {
  const discountText = formatDiscount(promotion);
  const validUntilText = formatValidUntil(promotion.validUntil);

  return (
    <div className="mb-3 p-4 rounded-xl bg-gradient-to-br from-primary-gold/15 to-primary-gold/5 border-2 border-primary-gold">
      <div className="space-y-3">
        {/* Header with title and badge */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-primary-gold flex-1">
            {promotion.title}
          </h3>
          {discountText && (
            <div className="px-2 py-1 bg-primary-gold rounded text-xs font-bold text-text-dark">
              {discountText}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary">
          {promotion.description}
        </p>

        {/* Code and validity */}
        <div className="space-y-2">
          {/* Code */}
          <div className="p-3 bg-background-card-dark rounded-lg border-2 border-primary-gold">
            <p className="text-sm font-bold text-primary-gold tracking-wider text-center">
              {promotion.code}
            </p>
          </div>

          {/* Validity date */}
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Clock className="w-4 h-4" />
            <span>Hasta {validUntilText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}




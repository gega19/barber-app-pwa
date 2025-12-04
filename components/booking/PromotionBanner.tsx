'use client';

import { Tag } from 'lucide-react';
import { Promotion } from '@/lib/api/endpoints';
import { formatDiscount } from '@/lib/utils/promotionUtils';

interface PromotionBannerProps {
  promotion: Promotion;
}

export function PromotionBanner({ promotion }: PromotionBannerProps) {
  const discountText = formatDiscount(promotion);

  return (
    <div className="mb-4 p-4 bg-gradient-to-br from-primary-gold/20 to-primary-gold/10 rounded-xl border-2 border-primary-gold">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary-gold rounded-lg flex-shrink-0">
          <Tag className="w-6 h-6 text-text-dark" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg font-bold text-primary-gold">
              {discountText}
            </span>
            <span className="px-2 py-0.5 bg-primary-gold rounded text-[10px] font-bold text-text-dark">
              ACTIVA
            </span>
          </div>
          <h3 className="text-sm font-semibold text-text-primary mb-1">
            {promotion.title}
          </h3>
          {promotion.description && (
            <p className="text-xs text-text-secondary line-clamp-2">
              {promotion.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}



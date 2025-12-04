'use client';

import { Tag } from 'lucide-react';
import { Promotion } from '@/lib/api/endpoints';
import { formatCurrency } from '@/lib/utils/profileUtils';
import { formatDiscount } from '@/lib/utils/promotionUtils';

interface PriceBreakdownProps {
  basePrice: number;
  discountAmount: number;
  totalPrice: number;
  promotion?: Promotion | null;
}

export function PriceBreakdown({
  basePrice,
  discountAmount,
  totalPrice,
  promotion,
}: PriceBreakdownProps) {
  const hasDiscount = discountAmount > 0;

  return (
    <div className="space-y-3">
      {hasDiscount && promotion && (
        <div className="p-4 bg-background-card-dark border border-border-gold rounded-xl">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">
                Precio original
              </span>
              <span className="text-base text-text-secondary line-through">
                {formatCurrency(basePrice)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-primary-gold" />
                <span className="text-sm font-bold text-primary-gold">
                  {formatDiscount(promotion)}
                </span>
              </div>
              <span className="text-base font-bold text-primary-gold">
                -{formatCurrency(discountAmount)}
              </span>
            </div>
          </div>
        </div>
      )}
      <div className="p-4 bg-primary-gold/10 border-2 border-primary-gold rounded-xl">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-text-primary">
            Total a pagar
          </span>
          <span className="text-2xl font-bold text-primary-gold">
            {formatCurrency(totalPrice)}
          </span>
        </div>
      </div>
    </div>
  );
}



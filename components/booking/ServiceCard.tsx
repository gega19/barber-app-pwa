'use client';

import { Scissors } from 'lucide-react';
import { Service, Promotion } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { calculatePriceBreakdown } from '@/lib/utils/bookingUtils';
import { cn } from '@/lib/utils/cn';
import { formatCurrency } from '@/lib/utils/profileUtils';

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  activePromotion?: Promotion | null;
  onTap: () => void;
}

export function ServiceCard({ service, isSelected, activePromotion, onTap }: ServiceCardProps) {
  const priceBreakdown = calculatePriceBreakdown(service, service.price, activePromotion);
  const finalPrice = priceBreakdown.totalPrice;
  const hasDiscount = priceBreakdown.discountAmount > 0;

  return (
    <div className="mb-3">
      <button
        onClick={onTap}
        className="w-full text-left"
      >
        <AppCard
          className={cn(
            'p-4 transition-all',
            isSelected
              ? 'bg-primary-gold/10 border-2 border-primary-gold'
              : 'border border-border-gold'
          )}
        >
          <div className="flex items-center gap-4">
            <div
              className={cn(
                'w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0',
                isSelected
                  ? 'bg-primary-gold'
                  : 'bg-background-card-dark'
              )}
            >
              <Scissors
                className={cn(
                  'w-6 h-6',
                  isSelected ? 'text-text-dark' : 'text-primary-gold'
                )}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className={cn(
                  'text-base font-bold mb-1',
                  isSelected ? 'text-primary-gold' : 'text-text-primary'
                )}
              >
                {service.name}
              </h3>
              {service.description && (
                <p className="text-xs text-text-secondary line-clamp-2">
                  {service.description}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end flex-shrink-0">
              {hasDiscount && (
                <span className="text-sm text-text-secondary line-through mb-1">
                  {formatCurrency(service.price)}
                </span>
              )}
              <span
                className={cn(
                  'text-xl font-bold',
                  isSelected ? 'text-primary-gold' : 'text-text-primary'
                )}
              >
                {formatCurrency(finalPrice)}
              </span>
            </div>
          </div>
        </AppCard>
      </button>
    </div>
  );
}



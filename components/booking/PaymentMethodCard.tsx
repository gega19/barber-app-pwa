'use client';

import { CheckCircle2 } from 'lucide-react';
import { PaymentMethod } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { cn } from '@/lib/utils/cn';

interface PaymentMethodCardProps {
  method: PaymentMethod;
  isSelected: boolean;
  onTap: () => void;
}

export function PaymentMethodCard({ method, isSelected, onTap }: PaymentMethodCardProps) {
  // Map payment types to emojis
  const getIcon = () => {
    const type = method.type?.toLowerCase();
    if (type === 'cash') return '💵';
    if (type === 'card') return '💳';
    if (type === 'transfer') return '📱';
    return '💳';
  };

  return (
    <div className="mb-3">
      <button onClick={onTap} className="w-full text-left">
        <AppCard
          className={cn(
            'p-4 transition-all',
            isSelected
              ? 'bg-primary-gold/10 border-2 border-primary-gold'
              : 'border border-border-gold'
          )}
        >
          <div className="flex items-center gap-4">
            <span className="text-3xl">{getIcon()}</span>
            <div className="flex-1 min-w-0">
              <h3
                className={cn(
                  'text-base font-semibold',
                  isSelected ? 'text-primary-gold' : 'text-text-primary'
                )}
              >
                {method.name}
              </h3>
            </div>
            {isSelected && (
              <CheckCircle2 className="w-5 h-5 text-primary-gold flex-shrink-0" />
            )}
          </div>
        </AppCard>
      </button>
    </div>
  );
}



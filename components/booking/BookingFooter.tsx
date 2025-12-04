'use client';

import { AppButton, ButtonType } from '@/components/common/AppButton';

interface BookingFooterProps {
  currentStep: number;
  onBack?: () => void;
  onNext: () => void;
  isLoading?: boolean;
}

export function BookingFooter({ currentStep, onBack, onNext, isLoading }: BookingFooterProps) {
  const getButtonText = () => {
    switch (currentStep) {
      case 0:
        return 'Continuar';
      case 3:
        return isLoading ? 'Confirmando...' : 'Confirmar';
      default:
        return 'Siguiente';
    }
  };

  return (
    <div className="px-5 py-5 bg-background-card border-t border-border-gold">
      <div className="flex gap-3">
        {currentStep > 0 && onBack && (
          <div className="flex-1">
            <AppButton
              text="Volver"
              onPressed={onBack}
              type={ButtonType.OUTLINE}
              disabled={isLoading}
            />
          </div>
        )}
        <div className={currentStep > 0 ? 'flex-1' : 'w-full'}>
          <AppButton
            text={getButtonText()}
            onPressed={onNext}
            type={ButtonType.PRIMARY}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  );
}



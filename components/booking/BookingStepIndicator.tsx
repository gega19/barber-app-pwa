'use client';

import { Scissors, Calendar, CreditCard, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface StepData {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

const steps: StepData[] = [
  { icon: Scissors, label: 'Servicio' },
  { icon: Calendar, label: 'Fecha' },
  { icon: CreditCard, label: 'Pago' },
  { icon: CheckCircle2, label: 'Confirmar' },
];

interface BookingStepIndicatorProps {
  currentStep: number;
}

export function BookingStepIndicator({ currentStep }: BookingStepIndicatorProps) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="flex items-center w-full">
                <div
                  className={cn(
                    'flex-1 h-0.5',
                    isCompleted || isActive
                      ? 'bg-primary-gold'
                      : 'bg-text-secondary/30'
                  )}
                />
                <div
                  className={cn(
                    'w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                    isActive || isCompleted
                      ? 'bg-primary-gold border-primary-gold'
                      : 'bg-background-card-dark border-border-gold'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-4 h-4',
                      isActive || isCompleted
                        ? 'text-text-dark'
                        : 'text-text-secondary'
                    )}
                  />
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'flex-1 h-0.5',
                      isCompleted
                        ? 'bg-primary-gold'
                        : 'bg-text-secondary/30'
                    )}
                  />
                )}
              </div>
              <span
                className={cn(
                  'text-[10px] mt-2 font-medium',
                  isActive
                    ? 'text-primary-gold'
                    : 'text-text-secondary'
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}


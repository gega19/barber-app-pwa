'use client';

import { Calendar, Clock, CheckCircle } from 'lucide-react';

interface AppointmentEmptyStateProps {
  tabIndex: number;
}

export function AppointmentEmptyState({ tabIndex }: AppointmentEmptyStateProps) {
  const getIcon = () => {
    if (tabIndex === 0) return Calendar;
    if (tabIndex === 1) return Clock;
    return CheckCircle;
  };

  const getMessage = () => {
    if (tabIndex === 0) return 'No tienes citas registradas';
    if (tabIndex === 1) return 'No tienes citas próximas';
    return 'No tienes citas completadas';
  };

  const getSubmessage = () => {
    if (tabIndex === 0) {
      return 'Cuando reserves una cita, aparecerá aquí';
    }
    if (tabIndex === 1) {
      return 'Tus próximas citas aparecerán aquí cuando las reserves';
    }
    return 'Las citas que completes aparecerán aquí';
  };

  const Icon = getIcon();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 min-h-[200px]">
      <Icon className="w-16 h-16 text-text-secondary mb-4" />
      <p className="text-text-primary text-center text-base font-semibold mb-2">
        {getMessage()}
      </p>
      <p className="text-text-secondary text-center text-sm">
        {getSubmessage()}
      </p>
    </div>
  );
}


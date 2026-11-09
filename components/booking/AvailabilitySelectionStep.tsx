'use client';

import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';
import { TimeSlot } from './TimeSlot';
import { formatDateForAPI } from '@/lib/utils/bookingUtils';
import { formatAppointmentDate } from '@/lib/utils/appointmentUtils';

interface AvailabilitySelectionStepProps {
  selectedDate: Date;
  selectedTime: string | null;
  availableSlots: string[];
  loadingSlots: boolean;
  error?: Error | null;
  onRetry?: () => void;
  onDateSelected: (date: Date) => void;
  onTimeSelected: (time: string) => void;
}

export function AvailabilitySelectionStep({
  selectedDate,
  selectedTime,
  availableSlots,
  loadingSlots,
  error,
  onRetry,
  onDateSelected,
  onTimeSelected,
}: AvailabilitySelectionStepProps) {
  const minDate = formatDateForAPI(new Date());
  const maxDate = formatDateForAPI(
    new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
  );

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(`${e.target.value}T00:00:00`);
    if (!isNaN(newDate.getTime())) {
      onDateSelected(newDate);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-text-primary mb-2">
        Selecciona fecha y hora
      </h2>
      <p className="text-sm text-text-secondary mb-6">
        Elige cuándo deseas tu cita
      </p>

      {/* Calendar */}
      <AppCard className="p-4 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <CalendarIcon className="w-5 h-5 text-primary-gold" />
          <label className="text-base font-semibold text-text-primary">
            Selecciona una fecha
          </label>
        </div>
        <input
          type="date"
          value={formatDateForAPI(selectedDate)}
          min={minDate}
          max={maxDate}
          onChange={handleDateChange}
          className="w-full px-4 py-3 bg-background-card-dark border border-border-gold rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent"
        />
        <p className="text-xs text-text-secondary mt-2">
          Fecha seleccionada: {formatAppointmentDate(selectedDate)}
        </p>
      </AppCard>

      {/* Time Slots */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-primary-gold" />
          <h3 className="text-lg font-semibold text-text-primary">
            Horarios disponibles
          </h3>
        </div>

        {loadingSlots ? (
          <div className="grid grid-cols-3 gap-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-14 bg-background-card-dark border border-border-gold rounded-lg animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="text-center py-8 text-text-secondary">
            <p>No pudimos cargar los horarios. Revisa tu conexión.</p>
            <button onClick={onRetry} className="text-primary-gold underline mt-3">Reintentar horarios</button>
          </div>
        ) : availableSlots.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Clock className="w-12 h-12 text-text-secondary/50 mb-4" />
            <p className="text-sm text-text-secondary text-center">
              No hay horarios disponibles para esta fecha
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {availableSlots.map((time) => (
              <TimeSlot
                key={time}
                time={time}
                isSelected={selectedTime === time}
                onTap={() => onTimeSelected(time)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



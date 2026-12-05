import { Appointment, AppointmentStatus } from '@/lib/api/endpoints';

/**
 * Formatea una fecha de cita en formato completo (ej: "Lunes, 15 Enero 2024")
 */
export function formatAppointmentDate(dateString: string | Date): string {
  const date = typeof dateString === 'string' ? new Date(`${dateString.slice(0, 10)}T00:00:00`) : dateString;
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Formatea una fecha de cita en formato corto (ej: "15 Ene 2024")
 */
export function formatShortDate(dateString: string): string {
  const date = typeof dateString === 'string' ? new Date(`${dateString.slice(0, 10)}T00:00:00`) : dateString;
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Obtiene el label traducido para un método de pago
 */
export function getPaymentMethodLabel(method: string): string {
  const methodLower = method.toLowerCase();
  switch (methodLower) {
    case 'cash':
      return 'Efectivo';
    case 'card':
      return 'Tarjeta';
    case 'transfer':
      return 'Transferencia';
    default:
      return method;
  }
}

/**
 * Obtiene la configuración de estado (label, badge type) para una cita
 */
export function getStatusConfig(status: AppointmentStatus) {
  switch (status) {
    case 'completed':
      return {
        label: 'Completada',
        badgeType: 'success' as const,
      };
    case 'upcoming':
    case 'pending':
      return {
        label: status === 'pending' ? 'Pendiente' : 'Próxima',
        badgeType: 'primary' as const,
      };
    case 'cancelled':
      return {
        label: 'Cancelada',
        badgeType: 'error' as const,
      };
  }
}

/**
 * Parsea la fecha y hora de una cita y las combina en un Date
 */
export function parseAppointmentDateTime(appointment: Appointment): Date {
  const date = new Date(`${appointment.date.slice(0, 10)}T00:00:00`);
  const [hours, minutes] = appointment.time.split(':').map(Number);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

/**
 * Verifica si una cita está próxima (pendiente o upcoming)
 */
export function isUpcoming(appointment: Appointment): boolean {
  return appointment.status === 'pending' || appointment.status === 'upcoming';
}

/**
 * Verifica si una cita puede ser cancelada
 * (debe estar pendiente o upcoming y no haber pasado)
 */
export function canCancel(appointment: Appointment): boolean {
  if (!isUpcoming(appointment)) return false;
  const appointmentDateTime = parseAppointmentDateTime(appointment);
  return appointmentDateTime > new Date();
}


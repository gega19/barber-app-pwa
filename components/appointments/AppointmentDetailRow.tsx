import { LucideIcon } from 'lucide-react';

interface AppointmentDetailRowProps {
  icon: LucideIcon;
  label: string;
  value: string;
  isMultiline?: boolean;
}

export function AppointmentDetailRow({ icon: Icon, label, value, isMultiline }: AppointmentDetailRowProps) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-secondary mb-1">{label}</p>
        <p className={`text-base text-text-primary ${isMultiline ? 'whitespace-pre-wrap' : ''}`}>
          {value}
        </p>
      </div>
    </div>
  );
}


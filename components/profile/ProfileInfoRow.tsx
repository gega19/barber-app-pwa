'use client';

import { LucideIcon, Edit } from 'lucide-react';

interface ProfileInfoRowProps {
  icon: LucideIcon;
  label: string;
  value: string;
  isEditable: boolean;
  fieldType?: string;
  onEdit?: () => void;
}

export function ProfileInfoRow({ icon: Icon, label, value, isEditable, onEdit }: ProfileInfoRowProps) {
  return (
    <div className="py-3">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-primary-gold/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-primary-gold" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-text-secondary mb-1">{label}</p>
          <p className="text-base font-medium text-text-primary">{value}</p>
        </div>
        {isEditable && onEdit && (
          <button
            onClick={onEdit}
            className="p-2 hover:bg-background-card-dark rounded-lg transition-colors flex-shrink-0"
            aria-label={`Editar ${label}`}
          >
            <Edit className="w-4 h-4 text-primary-gold" />
          </button>
        )}
      </div>
    </div>
  );
}


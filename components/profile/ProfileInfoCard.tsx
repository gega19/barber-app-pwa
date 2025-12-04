'use client';

import { User } from '@/lib/api/endpoints';
import { getDisplayValue } from '@/lib/utils/profileUtils';
import { AppCard } from '@/components/common/AppCard';
import { User as UserIcon, Mail, Phone, MapPin, Globe, Users } from 'lucide-react';
import { ProfileInfoRow } from './ProfileInfoRow';

interface ProfileInfoCardProps {
  user: User;
  onEditField: (label: string, currentValue: string, fieldType: string) => void;
}

export function ProfileInfoCard({ user, onEditField }: ProfileInfoCardProps) {
  return (
    <div className="px-4 pb-4">
      <h2 className="text-lg font-semibold text-text-primary mb-3 px-1">
        Información Personal
      </h2>
      <AppCard padding="p-4" className="w-full">
        <div className="space-y-0">
          <ProfileInfoRow
            icon={UserIcon}
            label="Nombre Completo"
            value={user.name}
            isEditable
            fieldType="name"
            onEdit={() => onEditField('Nombre Completo', user.name, 'name')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileInfoRow
            icon={Mail}
            label="Correo Electrónico"
            value={user.email}
            isEditable={false}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileInfoRow
            icon={Phone}
            label="Teléfono"
            value={getDisplayValue(user.phone)}
            isEditable
            fieldType="phone"
            onEdit={() => onEditField('Teléfono', user.phone || '', 'phone')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileInfoRow
            icon={MapPin}
            label="Ubicación"
            value={getDisplayValue(user.location)}
            isEditable
            fieldType="location"
            onEdit={() => onEditField('Ubicación', user.location || '', 'location')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileInfoRow
            icon={Globe}
            label="País"
            value={getDisplayValue(user.country)}
            isEditable
            fieldType="country"
            onEdit={() => onEditField('País', user.country || '', 'country')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileInfoRow
            icon={Users}
            label="Género"
            value={getDisplayValue(user.gender)}
            isEditable
            fieldType="gender"
            onEdit={() => onEditField('Género', user.gender || '', 'gender')}
          />
        </div>
      </AppCard>
    </div>
  );
}


'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { AppTextField } from '@/components/common/AppTextField';
import { AppButton, ButtonType } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';

interface EditFieldModalProps {
  label: string;
  fieldType: string;
  currentValue: string;
  onSave: (value: string) => void;
  onClose: () => void;
}

export function EditFieldModal({ label, fieldType, currentValue, onSave, onClose }: EditFieldModalProps) {
  const [value, setValue] = useState(currentValue === 'No configurado' ? '' : currentValue);
  const [selectedGender, setSelectedGender] = useState<string | null>(
    currentValue !== 'No configurado' ? currentValue : null
  );

  const handleSave = () => {
    const newValue = fieldType === 'gender' ? selectedGender : value.trim();
    if (newValue && newValue !== '') {
      onSave(newValue);
    }
    onClose();
  };

  const genderOptions = [
    { label: 'Masculino', value: 'Male' },
    { label: 'Femenino', value: 'Female' },
    { label: 'Otro', value: 'Other' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/50" onClick={onClose}>
      <div 
        className="w-full max-w-md mx-auto bg-background-card rounded-t-3xl max-h-[90vh] overflow-y-auto pb-24" 
        onClick={(e) => e.stopPropagation()}
      >
        <AppCard padding="p-6" className="w-full rounded-t-3xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-text-primary">
              Editar {label}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-background-card-dark rounded-lg transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          {fieldType === 'gender' ? (
            <div>
              <p className="text-sm text-text-secondary mb-3">Seleccionar Género</p>
              <div className="grid grid-cols-3 gap-3">
                {genderOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedGender(option.value)}
                    className={`py-3 px-4 rounded-lg border-2 transition-all ${
                      selectedGender === option.value
                        ? 'bg-primary-gold/20 border-primary-gold text-primary-gold font-semibold'
                        : 'bg-background-card-dark border-primary-gold/30 text-text-primary'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <AppTextField
              label={label}
              hint={label}
              value={value}
              onChange={setValue}
              autoFocus
            />
          )}

          <div className="mt-6 pb-4">
            <AppButton
              text="Guardar"
              onPressed={handleSave}
              type={ButtonType.PRIMARY}
              width="100%"
            />
          </div>
        </AppCard>
      </div>
    </div>
  );
}


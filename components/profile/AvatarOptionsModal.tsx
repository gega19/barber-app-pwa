'use client';

import { Camera, Image as ImageIcon, Palette, Trash2, ChevronRight } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';

interface AvatarOptionsModalProps {
  hasAvatar: boolean;
  onTakePhoto: () => void;
  onChooseFromGallery: () => void;
  onGenerateRandom: () => void;
  onRemove?: () => void;
  onClose: () => void;
}

export function AvatarOptionsModal({
  hasAvatar,
  onTakePhoto,
  onChooseFromGallery,
  onGenerateRandom,
  onRemove,
  onClose,
}: AvatarOptionsModalProps) {
  const handleOption = (callback: () => void) => {
    onClose();
    callback();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/50" onClick={onClose}>
      <div 
        className="w-full max-w-md mx-auto bg-background-card rounded-t-3xl max-h-[90vh] overflow-y-auto pb-24" 
        onClick={(e) => e.stopPropagation()}
      >
        <AppCard padding="p-6" className="w-full rounded-t-3xl">
          <h2 className="text-xl font-bold text-text-primary mb-6">
            Cambiar Avatar
          </h2>

          <div className="space-y-3 pb-4">
            <button
              onClick={() => handleOption(onTakePhoto)}
              className="w-full p-4 bg-background-card-dark border-2 border-primary-gold/30 rounded-xl flex items-center gap-4 hover:border-primary-gold/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary-gold/20 flex items-center justify-center flex-shrink-0">
                <Camera className="w-6 h-6 text-primary-gold" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-base font-medium text-text-primary">Tomar Foto</p>
                <p className="text-xs text-text-secondary">Usar la cámara para tomar una nueva foto</p>
              </div>
              <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
            </button>

            <button
              onClick={() => handleOption(onChooseFromGallery)}
              className="w-full p-4 bg-background-card-dark border-2 border-primary-gold/30 rounded-xl flex items-center gap-4 hover:border-primary-gold/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary-gold/20 flex items-center justify-center flex-shrink-0">
                <ImageIcon className="w-6 h-6 text-primary-gold" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-base font-medium text-text-primary">Elegir de Galería</p>
                <p className="text-xs text-text-secondary">Seleccionar una foto de tu galería</p>
              </div>
              <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
            </button>

            <button
              onClick={() => handleOption(onGenerateRandom)}
              className="w-full p-4 bg-background-card-dark border-2 border-primary-gold/30 rounded-xl flex items-center gap-4 hover:border-primary-gold/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary-gold/20 flex items-center justify-center flex-shrink-0">
                <Palette className="w-6 h-6 text-primary-gold" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-base font-medium text-text-primary">Generar Avatar</p>
                <p className="text-xs text-text-secondary">Generar un nuevo avatar aleatorio</p>
              </div>
              <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
            </button>

            {hasAvatar && onRemove && (
              <button
                onClick={() => handleOption(onRemove)}
                className="w-full p-4 bg-error/20 border-2 border-error/30 rounded-xl flex items-center gap-4 hover:border-error/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-error/20 flex items-center justify-center flex-shrink-0">
                  <Trash2 className="w-6 h-6 text-error" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-base font-medium text-error">Eliminar Foto</p>
                  <p className="text-xs text-error/80">Volver al avatar generado</p>
                </div>
                <ChevronRight className="w-5 h-5 text-error/50 flex-shrink-0" />
              </button>
            )}
          </div>
        </AppCard>
      </div>
    </div>
  );
}


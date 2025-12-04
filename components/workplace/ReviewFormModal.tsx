'use client';

import { useState } from 'react';
import { X, Star } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';
import { AppTextField } from '@/components/common/AppTextField';
import { AppButton, ButtonType } from '@/components/common/AppButton';

interface ReviewFormModalProps {
  onClose: () => void;
  onSubmit: (rating: number, comment?: string) => void;
  isSubmitting?: boolean;
}

export function ReviewFormModal({ onClose, onSubmit, isSubmitting }: ReviewFormModalProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (rating === 0) {
      alert('Por favor selecciona una calificación');
      return;
    }
    onSubmit(rating, comment.trim() || undefined);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/50" onClick={onClose}>
      <div
        className="w-full max-w-md mx-auto bg-background-card rounded-t-3xl max-h-[90vh] overflow-y-auto pb-24"
        onClick={(e) => e.stopPropagation()}
      >
        <AppCard padding="p-6" className="w-full rounded-t-3xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-text-primary">Dejar Reseña</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-background-card-dark rounded-lg transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Rating */}
            <div>
              <p className="text-base font-semibold text-text-primary mb-3">Calificación</p>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    onClick={() => setRating(i)}
                    className="p-2 hover:opacity-80 transition-opacity"
                    aria-label={`Calificar ${i} estrellas`}
                  >
                    <Star
                      className={`w-12 h-12 ${
                        i <= rating
                          ? 'text-primary-gold fill-primary-gold'
                          : 'text-text-secondary'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <p className="text-base font-semibold text-text-primary mb-3">
                Comentario (opcional)
              </p>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escribe tu experiencia..."
                rows={5}
                className="w-full px-4 py-3 bg-background-card-dark border-2 border-primary-gold/30 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary-gold resize-none"
              />
            </div>

            {/* Submit Button */}
            <AppButton
              text={isSubmitting ? 'Enviando...' : 'Enviar Reseña'}
              onPressed={handleSubmit}
              isLoading={isSubmitting}
              type={ButtonType.PRIMARY}
              width="100%"
            />
          </div>
        </AppCard>
      </div>
    </div>
  );
}


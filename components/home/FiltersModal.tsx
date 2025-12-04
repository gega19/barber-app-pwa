'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { HOME_CONSTANTS } from '@/lib/constants/homeConstants';
import { AppButton } from '../common/AppButton';
import { cn } from '@/lib/utils/cn';

interface FiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  sortBy: string;
  sortOrder: string;
  isBarberTab: boolean;
  onApply: (sortBy: string, sortOrder: string) => void;
}

export function FiltersModal({
  isOpen,
  onClose,
  sortBy: initialSortBy,
  sortOrder: initialSortOrder,
  isBarberTab,
  onApply,
}: FiltersModalProps) {
  const [sortBy, setSortBy] = useState(initialSortBy);
  const [sortOrder, setSortOrder] = useState(initialSortOrder);

  useEffect(() => {
    if (isOpen) {
      setSortBy(initialSortBy);
      setSortOrder(initialSortOrder);
    }
  }, [isOpen, initialSortBy, initialSortOrder]);

  if (!isOpen) return null;

  const handleApply = () => {
    onApply(sortBy, sortOrder);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full bg-background-card rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Filtros</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Ordenar por */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-text-primary mb-3">
            Ordenar por
          </h3>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSortBy(HOME_CONSTANTS.SORT_BY_RATING)}
              className={cn(
                'px-4 py-2.5 rounded-full text-sm font-medium transition-all',
                sortBy === HOME_CONSTANTS.SORT_BY_RATING
                  ? 'bg-primary-gold text-text-dark border-2 border-primary-gold'
                  : 'bg-background-card-dark text-text-primary border-2 border-primary-gold/30'
              )}
            >
              Calificación
            </button>
            <button
              onClick={() => setSortBy(HOME_CONSTANTS.SORT_BY_REVIEWS)}
              className={cn(
                'px-4 py-2.5 rounded-full text-sm font-medium transition-all',
                sortBy === HOME_CONSTANTS.SORT_BY_REVIEWS
                  ? 'bg-primary-gold text-text-dark border-2 border-primary-gold'
                  : 'bg-background-card-dark text-text-primary border-2 border-primary-gold/30'
              )}
            >
              Reseñas
            </button>
          </div>
        </div>

        {/* Orden */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-text-primary mb-3">
            Orden
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setSortOrder(HOME_CONSTANTS.SORT_ORDER_DESC)}
              className={cn(
                'flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all',
                sortOrder === HOME_CONSTANTS.SORT_ORDER_DESC
                  ? 'bg-primary-gold text-text-dark border-2 border-primary-gold'
                  : 'bg-background-card-dark text-text-primary border-2 border-primary-gold/30'
              )}
            >
              Mayor a menor
            </button>
            <button
              onClick={() => setSortOrder(HOME_CONSTANTS.SORT_ORDER_ASC)}
              className={cn(
                'flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all',
                sortOrder === HOME_CONSTANTS.SORT_ORDER_ASC
                  ? 'bg-primary-gold text-text-dark border-2 border-primary-gold'
                  : 'bg-background-card-dark text-text-primary border-2 border-primary-gold/30'
              )}
            >
              Menor a mayor
            </button>
          </div>
        </div>

        {/* Botón aplicar */}
        <AppButton
          text="Aplicar Filtros"
          onPressed={handleApply}
          type="primary"
          className="w-full"
        />
      </div>
    </div>
  );
}



'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';
import Link from 'next/link';

interface TermsCheckboxProps {
  value: boolean;
  onChanged: (value: boolean) => void;
}

const LANDING_URL = process.env.NEXT_PUBLIC_LANDING_URL || 'https://bartopve.vercel.app';

export function TermsCheckbox({ value, onChanged }: TermsCheckboxProps) {
  const openTerms = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(`${LANDING_URL}/terms-of-service`, '_blank');
  };

  const openPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(`${LANDING_URL}/privacy-policy`, '_blank');
  };

  return (
    <div className="flex items-start gap-3">
      <button
        type="button"
        onClick={() => onChanged(!value)}
        className="mt-0.5"
      >
        <div
          className={cn(
            'w-6 h-6 rounded border-2 flex items-center justify-center transition-colors',
            value
              ? 'bg-primary-gold border-primary-gold'
              : 'bg-transparent border-primary-gold/30'
          )}
        >
          {value && (
            <svg
              className="w-4 h-4 text-text-dark"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </button>
      <div className="flex-1">
        <p className="text-xs text-text-secondary leading-relaxed">
          Acepto los{' '}
          <button
            type="button"
            onClick={openTerms}
            className="text-primary-gold font-semibold hover:underline"
          >
            Términos y Condiciones
          </button>
          {' '}y la{' '}
          <button
            type="button"
            onClick={openPrivacy}
            className="text-primary-gold font-semibold hover:underline"
          >
            Política de Privacidad
          </button>
          .
        </p>
      </div>
    </div>
  );
}


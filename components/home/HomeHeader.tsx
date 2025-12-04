'use client';

import React from 'react';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth-store';
import { AppTextField } from '../common/AppTextField';

interface HomeHeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export function HomeHeader({ searchValue, onSearchChange }: HomeHeaderProps) {
  const { user } = useAuthStore();
  const firstName = user?.name?.split(' ')[0] || 'Usuario';

  return (
    <div className="px-4 pt-4 pb-2">
      <div className="flex flex-col">
        <div className="flex items-center mb-4">
          {/* Logo */}
          <div className="w-14 h-14 rounded-full shadow-lg shadow-primary-gold/30 mr-3 relative">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-primary-gold flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Bartop Logo"
                width={56}
                height={56}
                className="object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* Texto de saludo */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-primary-gold">
              Hola, {firstName}
            </h1>
            <p className="text-text-secondary text-sm mt-1">
              ¿Listo para un nuevo look?
            </p>
          </div>
        </div>

        {/* Campo de búsqueda */}
        <AppTextField
          hint="Buscar barberos, ubicación..."
          value={searchValue}
          onChange={onSearchChange}
          prefixIcon={<Search size={20} />}
        />
      </div>
    </div>
  );
}



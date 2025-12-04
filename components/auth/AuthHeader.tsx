'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Scissors } from 'lucide-react';

export function AuthHeader() {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="flex flex-col items-center">
      {/* Logo */}
      <div className="w-[120px] h-[120px] rounded-full shadow-lg shadow-primary-gold/30 mb-6 relative">
        <div className="w-[120px] h-[120px] rounded-full overflow-hidden bg-primary-gold flex items-center justify-center">
          {!logoError ? (
            <Image
              src="/logo.png"
              alt="Bartop Logo"
              width={120}
              height={120}
              className="object-cover"
              onError={() => setLogoError(true)}
            />
          ) : (
            <Scissors className="w-12 h-12 text-text-dark" />
          )}
        </div>
      </div>
      
      {/* App Name */}
      <h1 className="text-4xl font-bold text-primary-gold mb-2 tracking-wider">
        BARTOP
      </h1>
      
      {/* Tagline */}
      <p className="text-text-secondary text-sm">
        Encuentra a tu barbero ideal
      </p>
    </div>
  );
}

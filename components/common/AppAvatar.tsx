'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { buildImageUrl } from '@/lib/api/endpoints';
import { cn } from '@/lib/utils/cn';

interface AppAvatarProps {
  imageUrl?: string | null;
  name: string;
  avatarSeed?: string | null;
  size?: number;
  borderColor?: string;
  className?: string;
}

export function AppAvatar({
  imageUrl,
  name,
  avatarSeed,
  size = 40,
  borderColor,
  className,
}: AppAvatarProps) {
  const [imageError, setImageError] = useState(false);
  const [dicebearError, setDicebearError] = useState(false);
  const seed = avatarSeed || name.toLowerCase().replace(/\s+/g, '');
  const border = borderColor || 'border-primary-gold';
  const defaultAvatarUrl = `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&size=512`;
  const fullImageUrl = imageUrl ? buildImageUrl(imageUrl) : null;

  const getInitial = () => {
    return name && name.length > 0 ? name[0].toUpperCase() : '?';
  };

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden',
        'border-2',
        border === 'border-primary-gold' ? 'border-primary-gold' : '',
        'bg-black',
        className
      )}
      style={{ width: size, height: size }}
    >
      {fullImageUrl && !imageError ? (
        <Image
          src={fullImageUrl}
          alt={name}
          width={size}
          height={size}
          className="object-cover w-full h-full"
          onError={() => setImageError(true)}
        />
      ) : !dicebearError ? (
        // Use regular img tag for DiceBear to avoid Next.js Image restrictions
        <img
          src={defaultAvatarUrl}
          alt={name}
          width={size}
          height={size}
          className="object-cover w-full h-full"
          onError={() => setDicebearError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary-gold to-primary-gold/60 flex items-center justify-center">
          <span
            className="text-text-dark font-bold"
            style={{ fontSize: size * 0.4 }}
          >
            {getInitial()}
          </span>
        </div>
      )}
    </div>
  );
}


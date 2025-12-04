'use client';

import { User } from '@/lib/api/endpoints';
import { AppAvatar } from '@/components/common/AppAvatar';
import { Camera } from 'lucide-react';

interface ProfileHeaderProps {
  user: User;
  isUploadingAvatar?: boolean;
  onAvatarTap: () => void;
}

export function ProfileHeader({ user, isUploadingAvatar, onAvatarTap }: ProfileHeaderProps) {
  return (
    <div className="px-4 pt-6 pb-4">
      <div className="flex flex-col items-center">
        <div className="relative">
          <AppAvatar
            imageUrl={user.avatar}
            name={user.name}
            avatarSeed={user.avatarSeed || user.name}
            size={96}
            className="border-4 border-primary-gold"
          />
          <button
            onClick={onAvatarTap}
            disabled={isUploadingAvatar}
            className="absolute bottom-0 right-0 w-10 h-10 bg-primary-gold rounded-full flex items-center justify-center border-4 border-background-dark hover:bg-primary-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Editar avatar"
          >
            {isUploadingAvatar ? (
              <div className="w-5 h-5 border-2 border-text-dark border-t-transparent rounded-full animate-spin" />
            ) : (
              <Camera className="w-5 h-5 text-text-dark" />
            )}
          </button>
        </div>
        <h1 className="text-2xl font-bold text-primary-gold mt-4 mb-1">
          {user.name}
        </h1>
        <p className="text-text-secondary text-sm">
          {user.email}
        </p>
      </div>
    </div>
  );
}


'use client';

import { Instagram, Music } from 'lucide-react';

interface SocialMediaLinksProps {
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  iconSize?: number;
  spacing?: number;
}

export function SocialMediaLinks({ 
  instagramUrl, 
  tiktokUrl, 
  iconSize = 20,
  spacing = 8 
}: SocialMediaLinksProps) {
  if (!instagramUrl && !tiktokUrl) return null;

  return (
    <div className="flex items-center gap-2">
      {instagramUrl && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={iconSize} className="text-white" />
        </a>
      )}
      {tiktokUrl && (
        <a
          href={tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          aria-label="TikTok"
        >
          <Music size={iconSize} className="text-white" />
        </a>
      )}
    </div>
  );
}


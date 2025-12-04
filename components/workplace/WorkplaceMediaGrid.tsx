'use client';

import Image from 'next/image';
import { Play, Image as ImageIcon } from 'lucide-react';
import { WorkplaceMedia } from '@/lib/api/endpoints';
import { buildImageUrl } from '@/lib/api/endpoints';

interface WorkplaceMediaGridProps {
  media: WorkplaceMedia[];
  isLoading?: boolean;
}

export function WorkplaceMediaGrid({ media, isLoading }: WorkplaceMediaGridProps) {
  if (isLoading) {
    return (
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="aspect-square bg-background-card-dark rounded-xl animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (media.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <ImageIcon className="w-16 h-16 text-text-secondary/50 mb-4" />
        <p className="text-text-secondary text-center">No hay multimedia disponible</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-3">
        {media.map((item) => {
          const imageUrl = item.thumbnail || item.url;
          const fullUrl = buildImageUrl(imageUrl);

          return (
            <div
              key={item.id}
              className="relative aspect-square rounded-xl overflow-hidden bg-background-card-dark border-2 border-primary-gold/30"
            >
              {item.type === 'video' ? (
                <>
                  {fullUrl && (
                    <Image
                      src={fullUrl}
                      alt={item.caption || 'Video'}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  {item.caption && (
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                      <p className="text-white text-xs line-clamp-2">{item.caption}</p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {fullUrl && (
                    <Image
                      src={fullUrl}
                      alt={item.caption || 'Imagen'}
                      fill
                      className="object-cover"
                    />
                  )}
                  {item.caption && (
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                      <p className="text-white text-xs line-clamp-2">{item.caption}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}


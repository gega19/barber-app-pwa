'use client';

import React from 'react';

interface LoadingListProps {
  itemCount?: number;
}

export function LoadingList({ itemCount = 5 }: LoadingListProps) {
  return (
    <div className="p-4 space-y-4">
      {Array.from({ length: itemCount }).map((_, index) => (
        <div
          key={index}
          className="h-24 bg-background-card rounded-xl border-2 border-primary-gold/30 animate-pulse"
        />
      ))}
    </div>
  );
}



'use client';

import React from 'react';

interface LoadingListProps {
  itemCount?: number;
  count?: number;
  itemHeight?: number;
  className?: string;
}

export function LoadingList({ itemCount = 5, count, itemHeight = 96, className = '' }: LoadingListProps) {
  return (
    <div className={`p-4 space-y-4 ${className}`}>
      {Array.from({ length: count ?? itemCount }).map((_, index) => (
        <div
          key={index}
          style={{ height: itemHeight }}
          className="bg-background-card rounded-xl border-2 border-primary-gold/30 animate-pulse"
        />
      ))}
    </div>
  );
}



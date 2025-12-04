'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

interface AuthFormCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthFormCard({ children, className }: AuthFormCardProps) {
  return (
    <div
      className={cn(
        'w-full p-6 bg-background-card rounded-2xl border-2 border-primary-gold',
        className
      )}
    >
      {children}
    </div>
  );
}


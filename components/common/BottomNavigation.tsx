'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Map, Calendar, User } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { href: '/home', icon: Home, label: 'Inicio' },
  { href: '/discover', icon: Compass, label: 'Descubrir' },
  { href: '/map', icon: Map, label: 'Mapa' },
  { href: '/appointments', icon: Calendar, label: 'Citas' },
  { href: '/profile', icon: User, label: 'Perfil' },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-card border-t-2 border-primary-gold z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center flex-1 h-full transition-colors',
                isActive ? 'text-primary-gold' : 'text-text-secondary'
              )}
            >
              <Icon
                size={20}
                className={cn(
                  'mb-1',
                  isActive && 'text-primary-gold'
                )}
              />
              <span className="text-xs font-medium">{item.label}</span>
              {isActive && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-primary-gold" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}


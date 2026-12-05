'use client';

import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/store/auth-store';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { BottomNavigation } from '@/components/common/BottomNavigation';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, clearAuth } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const redirectingRef = useRef(false);
  const mountedRef = useRef(false);
  const lastPathRef = useRef<string | null>(null);

  // Initialize on mount
  useEffect(() => {
    mountedRef.current = true;
  }, []);

  // Listen for auth logout events from interceptor
  useEffect(() => {
    if (!mountedRef.current) return;

    const handleLogout = () => {
      if (redirectingRef.current) return;
      
      redirectingRef.current = true;
      clearAuth();
      
      // Small delay to ensure state is cleared
      const timer = setTimeout(() => {
        if (pathname && !pathname.startsWith('/login')) {
          router.replace('/login');
        }
        redirectingRef.current = false;
      }, 100);
      
      return () => clearTimeout(timer);
    };

    window.addEventListener('auth:logout', handleLogout);
    return () => {
      window.removeEventListener('auth:logout', handleLogout);
    };
  }, [clearAuth, pathname, router]);

  // Single effect to check auth and redirect - only runs when pathname changes
  useEffect(() => {
    if (!mountedRef.current || redirectingRef.current) return;
    
    // Skip if we just navigated to this path
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    
    // Check token in localStorage (source of truth)
    const hasToken = typeof window !== 'undefined' && !!localStorage.getItem('auth_token');
    
    // If no token and not on login page, redirect ONCE
    if (!hasToken && pathname && !pathname.startsWith('/login')) {
      redirectingRef.current = true;
      clearAuth();
      
      const timer = setTimeout(() => {
        router.replace('/login');
        setTimeout(() => {
          redirectingRef.current = false;
        }, 500);
      }, 50);
      
      return () => clearTimeout(timer);
    }
  }, [pathname, clearAuth, router]);

  // Don't show navigation on auth pages or detail pages
  const showNavigation = isAuthenticated && 
    pathname && 
    !pathname.startsWith('/login') &&
    !pathname.startsWith('/workplace/') &&
    !pathname.startsWith('/barber/') &&
    !pathname.startsWith('/appointments/') &&
    !pathname.startsWith('/booking/') &&
    pathname !== '/assistant';

  return (
    <div className="min-h-screen bg-background-dark">
      <main className="pb-20">{children}</main>
      {showNavigation && <BottomNavigation />}
    </div>
  );
}


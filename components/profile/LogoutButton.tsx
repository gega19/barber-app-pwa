'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/auth-store';
import { AppButton, ButtonType } from '@/components/common/AppButton';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
  const router = useRouter();
  const { clearAuth } = useAuthStore();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    const confirmed = window.confirm('¿Estás seguro de que deseas cerrar sesión?');
    
    if (confirmed) {
      setIsLoggingOut(true);
      clearAuth();
      router.push('/login');
    }
  };

  return (
    <div className="px-4 pb-6">
      <AppButton
        text="Cerrar Sesión"
        onPressed={handleLogout}
        isLoading={isLoggingOut}
        type={ButtonType.OUTLINE}
        icon={<LogOut className="w-5 h-5" />}
        width="100%"
      />
    </div>
  );
}


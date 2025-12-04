'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/auth-store';
import { authApi } from '@/lib/api/endpoints';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setAuth } = useAuthStore();

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await authApi.login(email, password);
      
      // authApi.login returns response.data from axios, which is LoginResponse
      // LoginResponse structure: { success: boolean, data: { accessToken: string, refreshToken: string, user: User } }
      // So response is already { success, data: { accessToken, refreshToken, user }, message }
      if (!response || !response.data) {
        throw new Error('Respuesta del servidor inválida');
      }
      
      const { accessToken, user } = response.data;
      
      if (!accessToken || !user) {
        console.error('Missing accessToken or user:', { accessToken: !!accessToken, user: !!user });
        throw new Error('Respuesta del servidor incompleta');
      }
      
      setAuth(user, accessToken);
      // Small delay to ensure token is saved and state is updated before navigation
      await new Promise(resolve => setTimeout(resolve, 200));
      router.push('/home');
      return { success: true };
    } catch (err: any) {
      // Don't log to console in development to avoid Next.js error overlay
      // Only log unexpected errors (not 401/403 which are expected for wrong credentials)
      const status = err.response?.status;
      if (status !== 401 && status !== 403) {
        console.error('Login error:', err);
      }
      
      const errorMessage = err.response?.data?.message || err.message || 'Error al iniciar sesión';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await authApi.register({ name, email, password });
      
      // authApi.register returns response.data from axios, which is LoginResponse
      // LoginResponse structure: { success: boolean, data: { accessToken: string, refreshToken: string, user: User } }
      // So response is already { success, data: { accessToken, refreshToken, user }, message }
      if (!response || !response.data) {
        throw new Error('Respuesta del servidor inválida');
      }
      
      const { accessToken, user } = response.data;
      
      if (!accessToken || !user) {
        throw new Error('Respuesta del servidor incompleta');
      }
      
      setAuth(user, accessToken);
      // Small delay to ensure token is saved and state is updated before navigation
      await new Promise(resolve => setTimeout(resolve, 200));
      router.push('/home');
      return { success: true };
    } catch (err: any) {
      // Don't log to console in development to avoid Next.js error overlay
      // Only log unexpected errors (not 401/403 which are expected for wrong credentials)
      const status = err.response?.status;
      if (status !== 401 && status !== 403) {
        console.error('Register error:', err);
      }
      
      const errorMessage = err.response?.data?.message || err.message || 'Error al registrarse';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    register,
    loading,
    error,
  };
}


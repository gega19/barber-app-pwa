import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User } from '../api/endpoints';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        // Store in localStorage for API interceptor FIRST
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token);
          localStorage.setItem('user_data', JSON.stringify(user));
          // Dispatch event to notify hooks that token is set
          window.dispatchEvent(new CustomEvent('auth:token-set'));
        }
        // Then update store
        set({ user, token, isAuthenticated: true });
      },
      clearAuth: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user_data');
          localStorage.removeItem('auth-storage');
        }
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => 
        typeof window !== 'undefined' ? localStorage : ({} as Storage)
      ),
      // Sync with localStorage on mount
      onRehydrateStorage: () => (state) => {
        if (typeof window !== 'undefined' && state) {
          const token = localStorage.getItem('auth_token');
          const userData = localStorage.getItem('user_data');
          
          // If we have token but store says not authenticated, sync it
          if (token && userData && !state.isAuthenticated) {
            try {
              const user = JSON.parse(userData);
              state.setAuth(user, token);
            } catch (e) {
              // Invalid user data, clear it
              localStorage.removeItem('auth_token');
              localStorage.removeItem('user_data');
              state.clearAuth();
            }
          }
          // If store says authenticated but no token, clear it
          else if (state.isAuthenticated && !token) {
            state.clearAuth();
          }
        }
      },
    }
  )
);

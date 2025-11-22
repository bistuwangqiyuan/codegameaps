// User Store - Zustand 状态管理
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Database } from '../lib/database.types';

type User = Database['public']['Tables']['users']['Row'];

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  updateUser: (updates: Partial<User>) => void;
  logout: () => void;
  checkGuestExpiration: () => boolean;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isGuest: false,
      isLoading: true,

      setUser: (user) => {
        set({
          user,
          isAuthenticated: !!user,
          isGuest: user?.is_guest || false,
          isLoading: false,
        });
      },

      updateUser: (updates) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updates },
          });
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isGuest: false,
          isLoading: false,
        });
      },

      checkGuestExpiration: () => {
        const user = get().user;
        if (!user || !user.is_guest || !user.guest_expires_at) {
          return false;
        }

        const expiresAt = new Date(user.guest_expires_at);
        const now = new Date();
        
        return now >= expiresAt;
      },
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isGuest: state.isGuest,
      }),
    }
  )
);


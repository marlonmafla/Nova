import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../services/api/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthActions {
  login: (user: User, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Estado inicial
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      // Acciones
      login: (user: User, token: string) => {
        localStorage.setItem('authToken', token);
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        localStorage.removeItem('authToken');
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      setUser: (user: User) => {
        set({ user });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Selectores útiles
export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading } = useAuthStore();
  return { user, token, isAuthenticated, isLoading };
};

export const useIsAdmin = () => {
  const user = useAuthStore((state) => state.user);
  return user?.rol?.nombre?.toLowerCase() === 'administrador' || user?.rol?.nombre?.toLowerCase() === 'admin';
};

export const useIsClient = () => {
  const user = useAuthStore((state) => state.user);
  return user?.rol?.nombre?.toLowerCase() === 'cliente' || user?.rol?.nombre?.toLowerCase() === 'customer';
};
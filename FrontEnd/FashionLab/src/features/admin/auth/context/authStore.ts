// Zustand
import { create } from 'zustand';
// Auth
import { IAuthStore } from '@/features/admin/auth/interfaces/context/IAuthStore';
import { ISendCredentialsDTO } from '@/features/admin/auth/interfaces/DTOs/ISendCredentialsDTO';
// Shared
import { sendDataService } from '@/shared/services/sendDataService';

// Usa rutas relativas para aprovechar el proxy de Vite y evitar CORS
const authBaseUrl: string = '/api/v1/auth';
const usersBaseUrl: string = '/api/v1/users';

export const authStore = create<IAuthStore>(set => ({
  isLoadingAuth: false,
  errorMessageAuth: null,

  // Login usa el servicio de usuarios (Mongo)
  login: async (credentials: ISendCredentialsDTO) => {
    set({ isLoadingAuth: true });
    try {
      await sendDataService(`${usersBaseUrl}/login`, credentials);
    } catch (error: any) {
      set({ errorMessageAuth: error });
    } finally {
      set({ isLoadingAuth: false });
    }
  },

  // Recuperación de contraseña usa rutas de Auth (SQLAlchemy)
  requestReset: async (correo: string) => {
    set({ isLoadingAuth: true });
    try {
      const res: any = await sendDataService(`${authBaseUrl}/request-reset`, { correo });
      // En DEBUG, el backend puede devolver { codigo } para facilitar pruebas
      if (res && typeof res.codigo !== 'undefined') {
        sessionStorage.setItem('nova_reset_code', String(res.codigo));
      }
    } catch (error: any) {
      set({ errorMessageAuth: error });
    } finally {
      set({ isLoadingAuth: false });
    }
  },

  verifyCode: async (correo: string, code: string) => {
    set({ isLoadingAuth: true });
    try {
      const res = await sendDataService(`${authBaseUrl}/verify-code`, { correo, codigo: parseInt(code, 10) });
      if (res?.token) sessionStorage.setItem('nova_reset_token', res.token);
    } catch (error: any) {
      set({ errorMessageAuth: error });
    } finally {
      set({ isLoadingAuth: false });
    }
  },

  changePassword: async (token: string, nuevaClave: string) => {
    set({ isLoadingAuth: true });
    try {
      await sendDataService(`${authBaseUrl}/change-password`, { token, nueva_clave: nuevaClave });
    } catch (error: any) {
      set({ errorMessageAuth: error });
    } finally {
      set({ isLoadingAuth: false });
    }
  },
}));

// Provide a default export so modules using `import useAuthStore from '...'` keep working
export default authStore;

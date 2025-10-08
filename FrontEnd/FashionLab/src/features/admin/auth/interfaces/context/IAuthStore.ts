import { ISendCredentialsDTO } from '@/features/admin/auth/interfaces/DTOs/ISendCredentialsDTO';

export interface IAuthStore {
  isLoadingAuth: boolean;
  errorMessageAuth: string | null;

  login: (credentials: ISendCredentialsDTO) => Promise<void>;
  requestReset: (correo: string) => Promise<void>;
  verifyCode: (correo: string, code: string) => Promise<void>;
  changePassword: (credentials: ISendCredentialsDTO) => Promise<void>;
}

// Providers
import { IGetProvidersDTO } from '@/features/admin/providers/interfaces/DTOs/IGetProvidersDTO';
import { IProvidersModel } from '@/features/admin/providers/models/IProvidersModel';
import { ISendProviderDTO } from '@/features/admin/providers/interfaces//DTOs/ISendProviderDTO';

export interface IProvidersStore {
  providersCounter: number;
  providersList: IGetProvidersDTO[];
  provider: IProvidersModel | null;
  isLoadingProviders: boolean;
  errorMessageProviders: string | null;

  getProvidersCounter: () => void;
  getProviders: (search?: string, order_by?: string) => Promise<void>;
  getProviderById: (providerId: number) => Promise<void>;
  addProvider: (provider: ISendProviderDTO) => Promise<void>;
  modifyProvider: (providerId: number, provider: ISendProviderDTO) => Promise<void>;
  deleteProvider: (providerId: number) => Promise<void>;
  changeStateProvider: (providerId: number, state: boolean) => Promise<void>;
  clearProvider: () => void;
  clearError: () => void;
}

// Zustand
import { create } from 'zustand';
// Providers
import { IGetProvidersDTO } from '@/features/admin/providers/interfaces/DTOs/IGetProvidersDTO';
import { IProvidersModel } from '@/features/admin/providers/models/IProvidersModel';
import { ISendProviderDTO } from '@/features/admin/providers/interfaces/DTOs/ISendProviderDTO';
import { IProvidersStore } from '@/features/admin/providers/interfaces/context/IProvidersStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';
import { paginationStore } from '@/shared/context/paginationStore';

const baseUrl: string = 'http://127.0.0.1:5000/api/v1/providers';

const pagination = paginationStore.getState().pagination;

export const providersStore = create<IProvidersStore>(set => ({
  providersCounter: 0,
  providersList: [],
  provider: null,
  isLoadingProviders: false,
  errorMessageProviders: null,

  getProvidersCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetProvidersCounter`);
      set({ providersCounter: data });
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    } finally {
      set({ isLoadingProviders: false });
    }
  },
  getProviders: async (search?: string, order_by?: string) => {
    set({ isLoadingProviders: true });

    try {
      const data = await getDataService<IGetProvidersDTO[]>(
        `${baseUrl}/GetAllProviders?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ providersList: data });
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    } finally {
      set({ isLoadingProviders: false });
    }
  },
  getProviderById: async (providerId: number) => {
    try {
      const data = await getDataService<IProvidersModel>(
        `${baseUrl}/GetProviderById/${providerId}`
      );

      set({ provider: data });
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    }
  },
  addProvider: async (provider: ISendProviderDTO) => {
    try {
      await sendDataService<IProvidersModel>(`${baseUrl}/AddProvider`, provider);
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    } finally {
      await providersStore.getState().getProviders();
    }
  },
  modifyProvider: async (providerId: number, provider: ISendProviderDTO) => {
    try {
      await modifyDataService<IProvidersModel>(
        `${baseUrl}/ModifyProvider/${providerId}`,
        'PUT',
        provider
      );
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    } finally {
      await providersStore.getState().getProviders();
    }
  },
  deleteProvider: async (providerId: number) => {
    try {
      await deleteDataService<IProvidersModel>(`${baseUrl}/DeleteProvider/${providerId}`);

      set(state => ({
        providersList: state.providersList.filter(provider => provider.id_proveedor != providerId),
      }));
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    } finally {
      await providersStore.getState().getProviders();
    }
  },
  changeStateProvider: async (providerId: number, state: boolean) => {
    try {
      await modifyDataService<IProvidersModel>(
        `${baseUrl}/ChangeStateProvider/${providerId}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessageProviders: error.message });
    } finally {
      await providersStore.getState().getProviders();
    }
  },
  clearProvider: async () => set({ provider: null }),
  clearError: async () => set({ errorMessageProviders: null }),
}));

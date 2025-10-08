// Zustand
import { create } from 'zustand';
// Sizes
import { IGetSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/IGetSizesDTO';
import { ISizesModel } from '@/features/admin/sizes/models/ISizesModel';
import { ISendSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/ISendSizesDTO';
import { ISizesStore } from '@/features/admin/sizes/interfaces/context/ISizesStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';

// Base URL vía proxy Vite (el router interno usa prefix "/sizes")
const baseUrl: string = '/api/v1/sizes/sizes';

export const sizesStore = create<ISizesStore>(set => ({
  sizesCounter: 0,
  sizesList: [],
  size: null,
  isLoadingSizes: false,
  errorMessageSizes: null,

  getSizesCounter: async () => {
    try {
      const data = await getDataService<IGetSizesDTO[]>(`${baseUrl}/`);
      set({ sizesCounter: data.length });
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      set({ isLoadingSizes: false });
    }
  },
  getSizes: async () => {
    set({ isLoadingSizes: true });
    try {
      const data = await getDataService<IGetSizesDTO[]>(`${baseUrl}/`);
      set({ sizesList: data, sizesCounter: data.length });
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      set({ isLoadingSizes: false });
    }
  },
  getSizeById: async (sizeId: string) => {
    try {
      const data = await getDataService<ISizesModel>(`${baseUrl}/${sizeId}`);
      set({ size: data });
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    }
  },
  addSize: async (size: ISendSizesDTO) => {
    try {
      const created = await sendDataService<ISizesModel>(`${baseUrl}/`, size);
      // Actualización optimista: agrega la talla creada inmediatamente
      set(state => ({
        sizesList: [...state.sizesList, created as unknown as IGetSizesDTO],
        sizesCounter: (state.sizesCounter || 0) + 1,
      }));
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  modifySize: async (sizeId: string, size: ISendSizesDTO) => {
    try {
      await modifyDataService<ISizesModel>(`${baseUrl}/${sizeId}`, 'PUT', size);
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  deleteSize: async (sizeId: string) => {
    try {
      await deleteDataService<ISizesModel>(`${baseUrl}/${sizeId}`);
      set(state => ({
        sizesList: state.sizesList.filter(size => String((size as any).id) !== String(sizeId)),
      }));
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  changeStateSize: async (_sizeId: string, _state: boolean) => {
    // No implementado en el backend actual; mantener para compatibilidad.
    return;
  },
  clearSize: async () => set({ size: null }),
  clearError: async () => set({ errorMessageSizes: null }),
}));
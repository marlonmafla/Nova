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
import { paginationStore } from '@/shared/context/paginationStore';

// Usar la ruta relativa para pasar por el proxy de Vite (-> 8000)
const baseUrl: string = '/api/v1/sizes';

const pagination = paginationStore.getState().pagination;

export const sizesStore = create<ISizesStore>(set => ({
  sizesCounter: 0,
  sizesList: [],
  size: null,
  isLoadingSizes: false,
  errorMessageSizes: null,

  getSizesCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetSizesCounter`);
      set({ sizesCounter: data });
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      set({ isLoadingSizes: false });
    }
  },
  getSizes: async (search?: string, order_by?: string) => {
    set({ isLoadingSizes: true });

    try {
      const data = await getDataService<IGetSizesDTO[]>(
        `${baseUrl}/GetAllSizes?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ sizesList: data });
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      set({ isLoadingSizes: false });
    }
  },
  getSizeById: async (sizeId: number) => {
    try {
      const data = await getDataService<ISizesModel>(
        `${baseUrl}/GetSizeById/${sizeId}`
      );

      set({ size: data });
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    }
  },
  addSize: async (size: ISendSizesDTO) => {
    try {
      await sendDataService<ISizesModel>(`${baseUrl}/AddSize`, size);
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  modifySize: async (sizeId: number, size: ISendSizesDTO) => {
    try {
      await modifyDataService<ISizesModel>(
        `${baseUrl}/ModifySize/${sizeId}`,
        'PUT',
        size
      );
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  deleteSize: async (sizeId: number) => {
    try {
      await deleteDataService<ISizesModel>(`${baseUrl}/DeleteSize/${sizeId}`);

      set(state => ({
        sizesList: state.sizesList.filter(size => Number(size.codigo_tallas) !== sizeId),
      }));
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  changeStateSize: async (sizeId: number, state: boolean) => {
    try {
      await modifyDataService<ISizesModel>(
        `${baseUrl}/ChangeStateSize/${sizeId}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessageSizes: error.message });
    } finally {
      await sizesStore.getState().getSizes();
    }
  },
  clearSize: async () => set({ size: null }),
  clearError: async () => set({ errorMessageSizes: null }),
}));
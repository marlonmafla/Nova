// Zustand
import { create } from 'zustand';
// Colors
import { IGetColorsDTO } from '@/features/admin/colors/interfaces/DTOs/IGetColorsDTO';
import { IColorsModel } from '@/features/admin/colors/models/IColorsModel';
import { ISendColorsDTO } from '@/features/admin/colors/interfaces/DTOs/ISendColorsDTO';
import { IColorsStore } from '@/features/admin/colors/interfaces/context/IColorsStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';
import { paginationStore } from '@/shared/context/paginationStore';

// Use app-origin with dev proxy to avoid CORS issues in dev
const baseUrl: string = '/api/v1/colors';

const pagination = paginationStore.getState().pagination;

export const colorsStore = create<IColorsStore>(set => ({
  colorsCounter: 0,
  colorsList: [],
  color: null,
  isLoadingColors: false,
  errorMessageColors: null,

  getColorsCounter: async () => {
    try {
      const data = await getDataService<Array<{ id: string; name: string; hex_code: string }>>(
        `${baseUrl}/`
      );
      set({ colorsCounter: Array.isArray(data) ? data.length : 0 });
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    } finally {
      set({ isLoadingColors: false });
    }
  },
  getColors: async (search?: string, order_by?: string) => {
    set({ isLoadingColors: true });

    try {
      const data = await getDataService<Array<{ id: string; name: string; hex_code: string }>>(
        `${baseUrl}/`
      );

      let mapped: IGetColorsDTO[] = Array.isArray(data)
        ? data.map(c => ({ id: c.id, codigo_color: c.hex_code, nombre: c.name }))
        : [];

      if (search) {
        const s = search.toLowerCase();
        mapped = mapped.filter(
          c => c.nombre.toLowerCase().includes(s) || c.codigo_color.toLowerCase().includes(s)
        );
      }
      if (order_by) {
        const desc = order_by.startsWith('-');
        const key = desc ? order_by.slice(1) : order_by;
        mapped.sort((a, b) => {
          const av = key === 'nombre' ? a.nombre : a.codigo_color;
          const bv = key === 'nombre' ? b.nombre : b.codigo_color;
          return desc ? bv.localeCompare(av) : av.localeCompare(bv);
        });
      }

      set({ colorsList: mapped });
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    } finally {
      set({ isLoadingColors: false });
    }
  },
  getColorById: async (colorId: string) => {
    try {
      const data = await getDataService<{ id: string; name: string; hex_code: string }>(
        `${baseUrl}/${colorId}`
      );

      const mapped: IColorsModel = {
        codigo_color: data.hex_code as unknown as number,
        nombre: data.name,
      };
      set({ color: mapped });
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    }
  },
  addColor: async (color: ISendColorsDTO) => {
    try {
      const payload = {
        name: color.nombre,
        hex_code: color.codigo_color,
        description: color.nombre,
      };
      await sendDataService(`${baseUrl}/`, payload);
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    } finally {
      await colorsStore.getState().getColors();
    }
  },
  modifyColor: async (colorId: string, color: ISendColorsDTO) => {
    try {
      const payload = {
        name: color.nombre,
        hex_code: color.codigo_color,
        description: color.nombre,
      };
      await modifyDataService(`${baseUrl}/${colorId}`, 'PUT', payload);
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    } finally {
      await colorsStore.getState().getColors();
    }
  },
  deleteColor: async (colorId: string) => {
    try {
      await deleteDataService(`${baseUrl}/${colorId}`);

      set(state => ({
        colorsList: state.colorsList.filter(color => color.id !== colorId),
      }));
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    } finally {
      await colorsStore.getState().getColors();
    }
  },
  changeStateColor: async (colorId: number, state: boolean) => {
    try {
      await modifyDataService<IColorsModel>(
        `${baseUrl}/ChangeStateColor/${colorId}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessageColors: error.message });
    } finally {
      await colorsStore.getState().getColors();
    }
  },
  clearColor: async () => set({ color: null }),
  clearError: async () => set({ errorMessageColors: null }),
}));
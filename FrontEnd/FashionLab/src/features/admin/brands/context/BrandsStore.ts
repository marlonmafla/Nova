// Zustand
import { create } from 'zustand';
// Brands
import { IGetBrandsDTO } from '@/features/admin/brands/interfaces/DTOs/IGetBrandsDTO';
import { IBrandsModel } from '@/features/admin/brands/models/IBrandsModel';
import { ISendBrandsDTO } from '@/features/admin/brands/interfaces/DTOs/ISendBrandsDTO';
import { IBrandsStore } from '@/features/admin/brands/interfaces/context/IBrandsStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';
import { paginationStore } from '@/shared/context/paginationStore';

// Usa rutas relativas para aprovechar el proxy de Vite
const baseUrl: string = '/api/v1/brands';

const pagination = paginationStore.getState().pagination;

export const brandsStore = create<IBrandsStore>(set => ({
  brandsCounter: 0,
  brandsList: [],
  brand: null,
  isLoadingBrands: false,
  errorMessageBrands: null,

  getBrandsCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetBrandsCounter`);
      set({ brandsCounter: data });
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    } finally {
      set({ isLoadingBrands: false });
    }
  },
  getBrands: async (search?: string, order_by?: string) => {
    set({ isLoadingBrands: true });

    try {
      const data = await getDataService<IGetBrandsDTO[]>(
        `${baseUrl}/GetAllBrands?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ brandsList: data });
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    } finally {
      set({ isLoadingBrands: false });
    }
  },
  getBrandById: async (brandId: number) => {
    try {
      const data = await getDataService<IBrandsModel>(
        `${baseUrl}/GetBrandById/${brandId}`
      );

      set({ brand: data });
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    }
  },
  addBrand: async (brand: ISendBrandsDTO) => {
    try {
      await sendDataService<IBrandsModel>(`${baseUrl}/AddBrand`, brand);
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    } finally {
      await brandsStore.getState().getBrands();
    }
  },
  modifyBrand: async (brandId: number, brand: ISendBrandsDTO) => {
    try {
      await modifyDataService<IBrandsModel>(
        `${baseUrl}/ModifyBrand/${brandId}`,
        'PUT',
        brand
      );
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    } finally {
      await brandsStore.getState().getBrands();
    }
  },
  deleteBrand: async (brandId: number) => {
    try {
      await deleteDataService<IBrandsModel>(`${baseUrl}/DeleteBrand/${brandId}`);

      set(state => ({
        brandsList: state.brandsList.filter(brand => Number(brand.codigo_marcas) !== brandId),
      }));
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    } finally {
      await brandsStore.getState().getBrands();
    }
  },
  changeStateBrand: async (brandId: number, state: boolean) => {
    try {
      await modifyDataService<IBrandsModel>(
        `${baseUrl}/ChangeStateBrand/${brandId}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessageBrands: error.message });
    } finally {
      await brandsStore.getState().getBrands();
    }
  },
  clearBrand: async () => set({ brand: null }),
  clearError: async () => set({ errorMessageBrands: null }),
}));
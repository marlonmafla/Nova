// Zustand
import { create } from 'zustand';
// Categories
import { IGetCategoryDTO } from '@/features/admin/category/interfaces/DTOs/IGetCategoryDTO';
import { ICategoryModel } from '@/features/admin/category/models/ICategoryModel';
import { ISendCategoryDTO } from '@/features/admin/category/interfaces/DTOs/ISendCategoryDTO';
import { ICategoryStore } from '@/features/admin/category/interfaces/context/ICategoryStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';
import { paginationStore } from '@/shared/context/paginationStore';

// Usa rutas relativas para aprovechar el proxy de Vite
const baseUrl: string = '/api/v1/categories';

const pagination = paginationStore.getState().pagination;

export const categoryStore = create<ICategoryStore>(set => ({
  categoriesCounter: 0,
  categoriesList: [],
  category: null,
  isLoadingCategory: false,
  errorMessageCategory: null,

  getCategoriesCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetCategoriesCounter`);
      set({ categoriesCounter: data });
    } catch (error: any) {
      set({ errorMessageCategory: error.message });
    } finally {
      set({ isLoadingCategory: false });
    }
  },
  getCategories: async (search?: string, order_by?: string) => {
    set({ isLoadingCategory: true });

    try {
      const data = await getDataService<IGetCategoryDTO[]>(
        `${baseUrl}/GetAllCategories?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ categoriesList: data });
    } catch (error: any) {
      set({ errorMessageCategory: error.message });
    } finally {
      set({ isLoadingCategory: false });
    }
  },
  getCategoryById: async (categoryId: number) => {
    // Activar estado de carga para el detalle
    set({ isLoadingCategory: true, errorMessageCategory: null });
    try {
      const data = await getDataService<ICategoryModel>(
        `${baseUrl}/GetCategoryByCode/${categoryId}`
      );

      set({ category: data });
    } catch (error: any) {
      set({ errorMessageCategory: error.message, category: null });
    } finally {
      set({ isLoadingCategory: false });
    }
  },
  addCategory: async (category: ISendCategoryDTO) => {
    try {
      await sendDataService<ICategoryModel>(`${baseUrl}/AddCategory`, category);
    } catch (error: any) {
      set({ errorMessageCategory: error.message });
    } finally {
      await categoryStore.getState().getCategories();
    }
  },
  modifyCategory: async (categoryId: number, category: ISendCategoryDTO) => {
    try {
      await modifyDataService<ICategoryModel>(
        `${baseUrl}/ModifyCategory/${categoryId}`,
        'PUT',
        category
      );
    } catch (error: any) {
      set({ errorMessageCategory: error.message });
    } finally {
      await categoryStore.getState().getCategories();
    }
  },
  deleteCategory: async (categoryId: number) => {
    try {
      await deleteDataService<ICategoryModel>(`${baseUrl}/DeleteCategory/${categoryId}`);

      set(state => ({
        categoriesList: state.categoriesList.filter(category => category.codigo_categoria != categoryId),
      }));
    } catch (error: any) {
      set({ errorMessageCategory: error.message });
    } finally {
      await categoryStore.getState().getCategories();
    }
  },
  changeStateCategory: async (categoryId: number, state: boolean) => {
    try {
      await modifyDataService<ICategoryModel>(
        `${baseUrl}/ChangeStateCategory/${categoryId}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessageCategory: error.message });
    } finally {
      await categoryStore.getState().getCategories();
    }
  },
  clearCategory: async () => set({ category: null }),
  clearError: async () => set({ errorMessageCategory: null }),
}));
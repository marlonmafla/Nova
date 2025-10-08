// Zustand
import { create } from 'zustand';
// Products
import { IGetProductsDTO } from '../interfaces/DTOs/IGetProductsDTO';
import { IProductsModel } from '@/features/admin/products/models/IProductsModel';
import { IProductsStore } from '@/features/admin/products/interfaces/context/IProductsStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';
import { paginationStore } from '@/shared/context/paginationStore';
import { ISendProductsDTO } from '../interfaces/DTOs/ISendProductsDTO';

const baseUrl: string = 'http://127.0.0.1:5000/api/v1/products';

const pagination = paginationStore.getState().pagination;

export const productsStore = create<IProductsStore>(set => ({
  productsCounter: 0,
  productsList: [],
  product: null,
  isLoadingProducts: false,
  errorMessageProducts: null,

  getProductsCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetProductsCounter`);
      set({ productsCounter: data });
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    } finally {
      set({ isLoadingProducts: false });
    }
  },
  getProducts: async (search?: string, order_by?: string) => {
    set({ isLoadingProducts: true });

    try {
      const data = await getDataService<IGetProductsDTO[]>(
        `${baseUrl}/GetAllProducts?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ productsList: data });
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    } finally {
      set({ isLoadingProducts: false });
    }
  },
  getProductById: async (productId: number) => {
    try {
      const data = await getDataService<IProductsModel>(
        `${baseUrl}/GetProductById/${productId}`
      );

      set({ product: data });
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    }
  },
  addProduct: async (product: ISendProductsDTO) => {
    try {
      await sendDataService<IProductsModel>(`${baseUrl}/AddProduct`, product);
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    } finally {
      await productsStore.getState().getProducts();
    }
  },
  modifyProduct: async (productId: number, product: ISendProductsDTO) => {
    try {
      await modifyDataService<IProductsModel>(
        `${baseUrl}/ModifyProduct/${productId}`,
        'PUT',
        product
      );
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    } finally {
      await productsStore.getState().getProducts();
    }
  },
  deleteProduct: async (productsId: number) => {
    try {
      await deleteDataService<IProductsModel>(`${baseUrl}/DeleteProduct/${productsId}`);

     
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    } finally {
      await productsStore.getState().getProducts();
    }
  },
  changeStateProduct: async (productId: number, state: boolean) => {
    try {
      await modifyDataService<IProductsModel>(
        `${baseUrl}/ChangeStateProduct/${productId}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessageProducts: error.message });
    } finally {
      await productsStore.getState().getProducts();
    }
  },
  clearProduct: async () => set({ product: null }),
  clearError: async () => set({ errorMessageProducts: null }),
}));
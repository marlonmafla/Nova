// Zustand
import { create } from 'zustand';
// Purchases
import { IPurchasesModel } from '@/features/admin/purchases/models/IPurchasesModel';
import { IGetPurchasesDTO } from '@/features/admin/purchases/interfaces/DTOs/IGetPurchasesDTO';
import { ISendPurchaseDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/ISendPurchaseDTO';
import { IPurchasesStore } from '@/features/admin/purchases/interfaces/context/IPurchasesStore';
import { enumPurchasesState } from '@/shared/interfaces/enums/enumPurchasesState';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { paginationStore } from '@/shared/context/paginationStore';

const baseUrl: string = 'http://127.0.0.1:5000/api/v1/purchases';

export const purchasesStore = create<IPurchasesStore>(set => ({
  purchasesCounter: 0,
  purchasesList: [],
  purchase: null,
  isLoadingPurchases: false,
  errorMessagePurchases: null,

  getPurchasesCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetPurchasesCounter`);
      set({ purchasesCounter: data });
    } catch (error: any) {
      set({ errorMessagePurchases: error.message });
    } finally {
      set({ isLoadingPurchases: false });
    }
  },
  getPurchases: async (search?: string, order_by?: string) => {
    const pagination = paginationStore.getState().pagination;
    set({ isLoadingPurchases: true });

    try {
      const data = await getDataService<IGetPurchasesDTO[]>(
        `${baseUrl}/GetAllPurchases?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ purchasesList: data });
    } catch (error: any) {
      set({ errorMessagePurchases: error });
    } finally {
      set({ isLoadingPurchases: false });
    }
  },
  getPurchaseByCode: async (purchaseCode: number) => {
    try {
      const data = await getDataService<IPurchasesModel>(
        `${baseUrl}/GetPurchaseByCode/${purchaseCode}`
      );

      set({ purchase: data });
    } catch (error: any) {
      set({ errorMessagePurchases: error.message });
    }
  },
  addPurchase: async (purchase: ISendPurchaseDTO) => {
    try {
      console.log('xd');
      await sendDataService<IPurchasesModel>(`${baseUrl}/AddPurchase`, purchase);
    } catch (error: any) {
      set({ errorMessagePurchases: error });
    } finally {
      await purchasesStore.getState().getPurchases();
    }
  },
  changeStatePurchase: async (purchaseCode: number, state: enumPurchasesState) => {
    try {
      await modifyDataService<IPurchasesModel>(
        `${baseUrl}/ChangeStatePurchase/${purchaseCode}`,
        'PATCH',
        state
      );
    } catch (error: any) {
      set({ errorMessagePurchases: error });
    } finally {
      await purchasesStore.getState().getPurchases();
    }
  },
  clearPurchase: async () => set({ purchase: null }),
}));

// Zustand
import { create } from 'zustand';
// Payments
import { IGetPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/IGetPaymentsDTO';
import { IPaymentsModel } from '@/features/admin/payments/models/IPaymentsModel';
import { ISendPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/ISendPaymentsDTO';
import { IPaymentsStore } from '@/features/admin/payments/interfaces/context/IPaymentsStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { paginationStore } from '@/shared/context/paginationStore';

const baseUrl: string = 'http://127.0.0.1:5000/api/v1/payments';

export const paymentsStore = create<IPaymentsStore>(set => ({
  paymentsCounter: 0,
  paymentsList: [],
  payment: null,
  isLoadingPayments: false,
  errorMessagePayments: null,

  getPaymentsCounter: async () => {
    try {
      const data = await getDataService<number>(`${baseUrl}/GetPaymentsCounter/${5}`);
      set({ paymentsCounter: data });
    } catch (error: any) {
      set({ errorMessagePayments: error.message });
    } finally {
      set({ isLoadingPayments: false });
    }
  },
  getPayments: async (search?: string, order_by?: string) => {
    const pagination = paginationStore.getState().pagination;
    set({ isLoadingPayments: true });

    try {
      const data = await getDataService<IGetPaymentsDTO[]>(
        `${baseUrl}/GetAllPayments/5?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}${search ? '&search=' + search : ''}${order_by ? '&order_by=' + order_by : ''}`
      );

      set({ paymentsList: data });
    } catch (error: any) {
      set({ errorMessagePayments: error.message });
    } finally {
      set({ isLoadingPayments: false });
    }
  },
  getPaymentById: async (paymentCode: number) => {
    try {
      const data = await getDataService<IPaymentsModel>(
        `${baseUrl}/GetPaymentByCode/${paymentCode}`
      );

      set({ payment: data });
    } catch (error: any) {
      set({ errorMessagePayments: error.message });
    }
  },
  acceptPayment: async (paymentCode: number) => {
    try {
      await modifyDataService<IPaymentsModel>(`${baseUrl}/AcceptPayment/${paymentCode}`, 'PATCH');
    } catch (error: any) {
      set({ errorMessagePayments: error.message });
    } finally {
      await paymentsStore.getState().getPayments();
    }
  },
  rejectPayment: async (paymentCode: number) => {
    try {
      await modifyDataService<IPaymentsModel>(`${baseUrl}/RejectPayment/${paymentCode}`, 'PATCH');
    } catch (error: any) {
      set({ errorMessagePayments: error.message });
    } finally {
      await paymentsStore.getState().getPayments();
    }
  },
  cancellatePayment: async (paymentCode: number) => {
    try {
      await modifyDataService<IPaymentsModel>(
        `${baseUrl}/CancellatePayment/${paymentCode}`,
        'PATCH'
      );
    } catch (error: any) {
      set({ errorMessagePayments: error.message });
    } finally {
      await paymentsStore.getState().getPayments();
    }
  },
  addPayment: async (payment: ISendPaymentsDTO) => {
    try {
      await sendDataService<IPaymentsModel>(`${baseUrl}/AddPayment`, payment);
    } catch (error: any) {
      console.log(error);
      set({ errorMessagePayments: error.message });
    } finally {
      await paymentsStore.getState().getPayments();
    }
  },
  clearPayment: async () => set({ payment: null }),
  clearError: async () => set({ errorMessagePayments: null }),
}));

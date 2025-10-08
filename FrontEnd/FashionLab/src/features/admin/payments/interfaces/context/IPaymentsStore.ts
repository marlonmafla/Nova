// Payments
import { IGetPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/IGetPaymentsDTO';
import { IPaymentsModel } from '@/features/admin/payments/models/IPaymentsModel';
import { ISendPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/ISendPaymentsDTO';

export interface IPaymentsStore {
  paymentsCounter: number;
  paymentsList: IGetPaymentsDTO[];
  payment: IPaymentsModel | null;
  isLoadingPayments: boolean;
  errorMessagePayments: string | null;

  getPaymentsCounter: () => Promise<void>;
  getPayments: (search?: string, order_by?: string) => Promise<void>;
  getPaymentById: (paymentCode: number) => Promise<void>;
  addPayment: (payment: ISendPaymentsDTO) => Promise<void>;
  acceptPayment: (paymentCode: number) => Promise<void>;
  rejectPayment: (paymentCode: number) => Promise<void>;
  cancellatePayment: (paymentCode: number) => Promise<void>;
  clearPayment: () => void;
  clearError: () => void;
}

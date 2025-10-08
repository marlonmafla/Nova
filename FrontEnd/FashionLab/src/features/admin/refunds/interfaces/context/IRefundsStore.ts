import { IRefundsModel } from '@/features/admin/refunds/interfaces/IRefundsModel';
import { IRefundsDTO } from '@/features/admin/refunds/interfaces//DTO/IRefundsDTO';

export interface IRefundsStore {
  refundsList: IRefundsModel[];
  isLoadingRefunds: boolean;
  errorMessageRefunds: string | null;

  getRefund: () => Promise<void>;
  addRefund: (devolucion: IRefundsDTO) => Promise<void>;
}

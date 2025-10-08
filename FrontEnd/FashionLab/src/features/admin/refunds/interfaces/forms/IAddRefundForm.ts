// Providers
import { IRefundsRef } from '@/features/admin/refunds/interfaces/refs/IRefundsRef';

export interface IAddRefundsForm {
  refundsRef: IRefundsRef;
  showAddModal: boolean;
  action: () => void;
  actionOnClose?: () => void;
}

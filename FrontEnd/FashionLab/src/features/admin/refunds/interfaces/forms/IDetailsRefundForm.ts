// Providers
import { IRefundsRef } from '@/features/admin/refunds/interfaces/refs/IRefundsRef';

export interface IDetailsRefundForm {
  refundsRef: IRefundsRef;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}

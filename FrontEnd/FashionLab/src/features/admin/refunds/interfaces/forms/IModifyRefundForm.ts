// Providers
import { IRefundsRef } from '@/features/admin/refunds/interfaces/refs/IRefundsRef';

export interface IModifyRefundsForm {
  refundsRef: IRefundsRef;
  showModifyModal: boolean;
  action: () => void;
  actionOnClose: () => void;
}

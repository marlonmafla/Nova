// Sales
import { ISalesRef } from '@/features/admin/sales/interfaces/refs/ISalesRef';

export interface IModifySaleForm {
  salesRef: ISalesRef;
  showModifyModal: boolean;
  action: () => void;
  actionOnClose: () => void;
}

// Sales
import { ISalesRef } from '@/features/admin/sales/interfaces/refs/ISalesRef';

export interface IAddSaleForm {
  salesRef: ISalesRef;
  showAddModal: boolean;
  action: () => void;
  actionOnClose?: () => void;
}

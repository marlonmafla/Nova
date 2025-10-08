// Sales
import { ISalesRef } from '@/features/admin/sales/interfaces/refs/ISalesRef';

export interface IDetailsSaleForm {
  salesRef: ISalesRef;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}

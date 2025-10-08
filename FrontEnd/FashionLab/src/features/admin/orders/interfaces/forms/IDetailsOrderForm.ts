// Orders
import { IOrdersRef } from '@/features/admin/orders/interfaces/refs/IOrdersRef';

export interface IDetailsOrderForm {
  ordersRef: IOrdersRef;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}

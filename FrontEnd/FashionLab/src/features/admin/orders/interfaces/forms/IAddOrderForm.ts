// Orders
import { IOrdersRef } from '@/features/admin/orders/interfaces/refs/IOrdersRef';

export interface IAddOrderForm {
  ordersRef: IOrdersRef;
  showAddModal: boolean;
  action: () => void;
  actionOnClose?: () => void;
}

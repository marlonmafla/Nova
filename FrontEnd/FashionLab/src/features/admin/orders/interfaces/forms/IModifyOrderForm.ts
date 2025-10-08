// Orders
import { IOrdersRef } from '@/features/admin/orders/interfaces/refs/IOrdersRef';

export interface IModifyOrderForm {
  ordersRef: IOrdersRef;
  showModifyModal: boolean;
  action: () => void;
  actionOnClose: () => void;
}

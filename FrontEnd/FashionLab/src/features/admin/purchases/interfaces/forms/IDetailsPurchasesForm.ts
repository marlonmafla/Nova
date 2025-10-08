// Purchases
import { IPurchasesRef } from '@/features/admin/purchases/interfaces/refs/IPurchasesRef';
import { IAddPurchaseDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IAddPurchaseDTO';

export interface IDetailsPurchasesForm {
  purchasesRef: IPurchasesRef;
  purchasesProductsList: Array<IAddPurchaseDTO>;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}

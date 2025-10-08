// Purchases
import { IPurchasesRef } from '@/features/admin/purchases/interfaces/refs/IPurchasesRef';
import { IAddPurchaseDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IAddPurchaseDTO';
import { SetStateAction } from 'react';

export interface IAddPurchasesForm {
  purchasesRef: IPurchasesRef;
  purchasesProductsList: Array<IAddPurchaseDTO>;
  setPurchasesProductsList: React.Dispatch<SetStateAction<IAddPurchaseDTO[]>>;
  showAddModal: boolean;
  action: () => void;
  actionOnClose?: () => void;
}

// Providers
import { IGetPurchasesDTO } from '@/features/admin/purchases/interfaces/DTOs/IGetPurchasesDTO';
import { ISendPurchaseDTO } from '@/features/admin/purchases/interfaces//DTOs/AddPurchaseDTOs/ISendPurchaseDTO';
import { IPurchasesModel } from '@/features/admin/purchases/models/IPurchasesModel';
// Shared
import { enumPurchasesState } from '@/shared/interfaces/enums/enumPurchasesState';

export interface IPurchasesStore {
  purchasesCounter: number;
  purchasesList: IGetPurchasesDTO[];
  purchase: IPurchasesModel | null;
  isLoadingPurchases: boolean;
  errorMessagePurchases: string | null;

  getPurchasesCounter: () => void;
  getPurchases: (search?: string, order_by?: string) => Promise<void>;
  getPurchaseByCode: (purchaseCode: number) => Promise<void>;
  addPurchase: (purchase: ISendPurchaseDTO) => Promise<void>;
  changeStatePurchase: (purchaseCode: number, state: enumPurchasesState) => Promise<void>;
  clearPurchase: () => void;
}

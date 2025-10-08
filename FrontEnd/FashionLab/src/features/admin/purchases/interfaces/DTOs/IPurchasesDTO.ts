// Purchases
import { enumPurchasesState } from '@/features/admin/purchases/interfaces/DTOs/enumPurchasesState';
import { IPurchasesProductsDTO } from '@/features/admin/purchases/interfaces/DTOs/IPurchasesProductsDTO';
import { IAddPurchaseDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IAddPurchaseDTO';

export interface IPurchasesDTO {
  fecha_compra: Date;
  fecha_registro?: Date;
  id_proveedor: number;
  total?: number;
  estado?: enumPurchasesState;
  add_purchase_list: Array<IAddPurchaseDTO>;
  compra_productos?: Array<IPurchasesProductsDTO>;
}

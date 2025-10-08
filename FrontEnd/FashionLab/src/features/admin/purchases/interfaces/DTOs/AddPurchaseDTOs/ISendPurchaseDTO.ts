import { IPurchasesProductsListDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IPurchasesProductsListDTO';

export interface ISendPurchaseDTO {
  fecha_compra: Date;
  id_proveedor: number;
  add_purchase_list: Array<IPurchasesProductsListDTO>;
}

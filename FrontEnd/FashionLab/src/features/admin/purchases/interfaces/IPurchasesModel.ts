// Purchases
import { enumPurchasesState } from '@/features/admin/purchases/interfaces/DTOs/enumPurchasesState';
import { IPurchaseProductsModel } from '@/features/admin/purchases/interfaces/IPurchaseProductsModel';

export interface IPurchasesModel {
  codigo_compra: number;
  fecha_compra: Date;
  fecha_registro: Date;
  id_proveedor: string;
  total: number;
  estado: enumPurchasesState;
  compra_productos: Array<IPurchaseProductsModel>;
}

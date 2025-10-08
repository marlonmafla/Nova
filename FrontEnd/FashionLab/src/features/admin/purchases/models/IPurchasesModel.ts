import { enumPurchasesState } from '@/shared/interfaces/enums/enumPurchasesState';
import { IPurchasesProductsModel } from '@/features/admin/purchases/models/IPurchasesProductsModel';

export interface IPurchasesModel {
  codigo_compra: number;
  fecha_compra: Date;
  fecha_registro: Date;
  proveedor: string;
  estado: enumPurchasesState;
  total: number;
  compra_productos: Array<IPurchasesProductsModel>;
}

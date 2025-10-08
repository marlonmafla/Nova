import { IAddPurchasePTCListDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IAddPurchasePTCListDTO';

export interface IAddPurchaseDTO {
  codigo_producto: number;
  precio_unitario?: number;
  ptc_list: Array<IAddPurchasePTCListDTO>;
}

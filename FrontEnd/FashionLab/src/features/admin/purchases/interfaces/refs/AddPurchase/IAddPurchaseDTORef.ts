import { IAddPurchasePTCListDTORef } from '@/features/admin/purchases/interfaces/refs/AddPurchase/IAddPurchasePTCListDTORef';

export interface IAddPurchaseDTORef {
  codigo_producto: React.RefObject<HTMLSelectElement | null>;
  precio_unitario: React.RefObject<HTMLInputElement | null>;
  ptc_list: Array<IAddPurchasePTCListDTORef>;
}

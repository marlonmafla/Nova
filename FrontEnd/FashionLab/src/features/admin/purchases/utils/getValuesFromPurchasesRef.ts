// Purchases
import { IPurchasesRef } from '@/features/admin/purchases/interfaces/refs/IPurchasesRef';
import { ISendPurchaseDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/ISendPurchaseDTO';
import { IPurchasesProductsListDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IPurchasesProductsListDTO';

// Metodo para obtener el valor del purchasesRef
export const getValuesFromPurchasesRef = (
  purchasesRef: IPurchasesRef,
  purchasesProductsList: Array<IPurchasesProductsListDTO>
) => {
  const fecha_compra = new Date(purchasesRef.fecha_compra.current?.value.trim() || '');
  const id_proveedor = Number(purchasesRef.id_proveedor.current?.value.trim()) || 0;

  const purchaseData: ISendPurchaseDTO = {
    fecha_compra,
    id_proveedor,
    add_purchase_list: purchasesProductsList,
  };

  return purchaseData;
};

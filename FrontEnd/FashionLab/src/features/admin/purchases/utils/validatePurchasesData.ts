// Purchases
import { IPurchasesRef } from '@/features/admin/purchases/interfaces/refs/IPurchasesRef';
// Shared
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { IPurchasesProductsListDTO } from '../interfaces/DTOs/AddPurchaseDTOs/IPurchasesProductsListDTO';

// Metodo para validar el contenido del purchasesRef
export const validatePurchasesData = (
  purchasesRef: IPurchasesRef,
  purchasesProductsList: IPurchasesProductsListDTO[]
) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(purchasesRef.id_proveedor.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El proveedor es obligatorio', () => '');
  if (!requiredValidate(purchasesRef.fecha_compra.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'La fecha de compra es obligatoria', () => '');
  if (!requiredValidate(purchasesProductsList))
    return errorAlert(
      'Ha ocurrido un error',
      'Debe tener productos agregados a la compra',
      () => ''
    );

  return true;
};

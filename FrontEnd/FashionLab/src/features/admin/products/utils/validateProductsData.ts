// Products
import { IProductsRef } from '@/features/admin/products/interfaces/refs/IProductsRef';
// Shared
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de los productos
export const validateProductsData = (productsRef: IProductsRef) => {

  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(productsRef.codigo_productos.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El código del producto es obligatorio', () => '');
  if (!requiredValidate(productsRef.nombre.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El nombre es obligatorio', () => '');
  if (!requiredValidate(productsRef.precio_unitario.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El precio unitario es obligatorio', () => '');
  if (!requiredValidate(productsRef.stock.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El stock es obligatorio', () => '');
  if (!requiredValidate(productsRef.margen_detail.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El margen al detal es obligatorio', () => '');
  if (!requiredValidate(productsRef.margen_mayorista.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El margen al mayorista es obligatorio', () => '');
  if (!requiredValidate(productsRef.estado.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El estado es obligatorio', () => '');
  if (!requiredValidate(productsRef.codigo_marca.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El código de la marca es obligatorio', () => '');
  if (!requiredValidate(productsRef.codigo_categoria.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El código de la categoría es obligatorio', () => '');
  if (!requiredValidate(productsRef.referencia.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'La referencia es obligatoria', () => '');
  if (!requiredValidate(productsRef.total.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El total es obligatorio', () => '');

  return true;
};
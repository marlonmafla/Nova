// Brands
import { IBrandsRef } from '@/features/admin/brands/interfaces/refs/IBrandsRef';
// Shared
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de las marcas
export const validateBrandsData = (brandsRef: IBrandsRef) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(brandsRef.codigo_marcas.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El código de marca es obligatorio', () => '');
  if (!requiredValidate(brandsRef.nombre.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El nombre de la marca es obligatorio', () => '');

  // Validaciones para la longitud del código de marca (Ejemplo: #FFFFFF)
  if (!lengthValidate(brandsRef.codigo_marcas.current?.value, 7, 7))
    return errorAlert(
      'Ha ocurrido un error',
      'El código de marca debe ser de 7 caracteres',
      () => ''
    );

  return true;
};
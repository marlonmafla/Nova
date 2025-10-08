// Sizes
import { ISizesRef } from '@/features/admin/sizes/interfaces/refs/ISizesRef';
// Shared
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de los tamaños
export const validateSizesData = (sizesRef: ISizesRef) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(sizesRef.codigo_tallas.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El código de tamaño es obligatorio', () => '');
  if (!requiredValidate(sizesRef.nombre.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El nombre del tamaño es obligatorio', () => '');

  // Validaciones para la longitud del código de tamaño (Ejemplo: #FFFFFF)
  if (!lengthValidate(sizesRef.codigo_tallas.current?.value, 7, 7))
    return errorAlert(
      'Ha ocurrido un error',
      'El código de tamaño debe ser de 7 caracteres',
      () => ''
    );

  return true;
};
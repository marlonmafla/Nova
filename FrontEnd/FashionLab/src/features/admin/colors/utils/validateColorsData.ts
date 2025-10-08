// Colors
import { IColorsRef } from '@/features/admin/colors/interfaces/refs/IColorsRef';
// Shared
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de los colores
export const validateColorsData = (colorsRef: IColorsRef) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(colorsRef.codigo_color.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El código de color es obligatorio', () => '');
  if (!requiredValidate(colorsRef.nombre.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El nombre del color es obligatorio', () => '');

  // Validaciones para la longitud del código de color (Ejemplo: #FFFFFF)
  if (!lengthValidate(colorsRef.codigo_color.current?.value, 7, 7))
    return errorAlert(
      'Ha ocurrido un error',
      'El código de color debe ser de 7 caracteres',
      () => ''
    );

  return true;
};
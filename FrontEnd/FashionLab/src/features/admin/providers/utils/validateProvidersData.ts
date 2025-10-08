// Providers
import { IProvidersRef } from '@/features/admin/providers/interfaces/refs/IProvidersRef';
// Shared
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de los proveedores
export const validateProvidersData = (providersRef: IProvidersRef) => {
  // Agregar NIT cuando sea persona juridica
  if (providersRef.tipo_documento.current && providersRef.tipo_persona.current?.value == 'Juridica')
    providersRef.tipo_documento.current.value = 'NIT';

  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(providersRef.tipo_persona.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El tipo persona es obligatorio', () => '');
  if (!requiredValidate(providersRef.tipo_documento.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El tipo documento es obligatorio', () => '');
  if (!requiredValidate(providersRef.documento.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El documento es obligatorio', () => '');
  if (!requiredValidate(providersRef.razon_social.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'La razón social es obligatorio', () => '');
  if (!requiredValidate(providersRef.correo.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El correo es obligatorio', () => '');
  // if (!requiredValidate(providersRef.telefono.current?.value))
  //   return errorAlert('Ha ocurrido un error', 'El teléfono es obligatorio', () => '');
  if (!requiredValidate(providersRef.pais.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El país es obligatorio', () => '');
  if (!requiredValidate(providersRef.departamento.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El departamento es obligatorio', () => '');
  if (!requiredValidate(providersRef.ciudad.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'La ciudad es obligatorio', () => '');
  if (!requiredValidate(providersRef.direccion.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'La dirección es obligatorio', () => '');

  // Validaciones para el correo
  if (!emailValidate(providersRef.correo.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El correo es invalido', () => '');

  // Validaciones para el numero
  if (!numberValidate(providersRef.telefono.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El teléfono es invalido', () => '');

  // Validacion para la longitud del numero
  if (!lengthValidate(providersRef.telefono.current?.value, 0, 16))
    return errorAlert(
      'Ha ocurrido un error',
      'El teléfono debe ser menor a 16 caracteres',
      () => ''
    );

  return true;
};

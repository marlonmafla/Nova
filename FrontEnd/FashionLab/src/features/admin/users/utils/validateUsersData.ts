// Users
import { IUsersRef } from '@/features/admin/users/interfaces/refs/IUsersRef';
// Shared
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de los usuarios
export const validateUsersData = (usersRef: IUsersRef) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(usersRef.username.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El username es obligatorio', () => '');
  if (!requiredValidate(usersRef.correo.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El correo es obligatorio', () => '');
  if (!requiredValidate(usersRef.rol.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El rol es obligatorio', () => '');

  // Validaciones para el correo
  if (!emailValidate(usersRef.correo.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El correo es invalido', () => '');

  return true;
};
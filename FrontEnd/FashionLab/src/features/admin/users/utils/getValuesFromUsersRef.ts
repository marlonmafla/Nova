// Users
import { IUsersRef } from '@/features/admin/users/interfaces/refs/IUsersRef';
import { ISendUserDTO } from '../interfaces/DTOs/ISendUsersDTO';

// Metodo para obtener los valores de las referencias
export const getValuesFromUsersRef = (usersRef: IUsersRef) => {
  const username = usersRef.username.current?.value.trim() || '';
  const correo = usersRef.correo.current?.value.trim().toLocaleLowerCase() || '';
  const clave = usersRef.clave.current?.value.trim() || '';
  const id_rol = Number(usersRef.rol.current?.value.trim() || '');

  const userData: ISendUserDTO = {
    username,
    correo,
    clave,
    id_rol,
  };

  return userData;
};

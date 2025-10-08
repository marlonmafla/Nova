// Users
import { IUsersModel } from '@/features/admin/users/models/IUsersModel';
import { IUsersRef } from '@/features/admin/users/interfaces/refs/IUsersRef';

// Metodo para llenar las referencias de userRef con los datos del usuario
export const fillOutTheUsersRef = (user: IUsersModel, usersRef: IUsersRef) => {
  usersRef.id_usuario.current &&
    (usersRef.id_usuario.current.value = String(user.id_usuario) ?? null);
  usersRef.username.current &&
    (usersRef.username.current.value = user.username ?? null);
  usersRef.correo.current &&
    (usersRef.correo.current.value = user.correo ?? null);
  usersRef.estado.current &&
    (usersRef.estado.current.value = String(user.estado) ?? null);
  usersRef.rol.current &&
    (usersRef.rol.current.value = user.rol ?? null);
};
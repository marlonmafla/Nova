import { useUsersRef } from './useUsersRef';

// Metodo para vaciar las referencias de userRef con los datos del usuario
export const useEmptyTheUsersRef = () => {
  const usersRef = useUsersRef();

  return () => {
    usersRef.id_usuario.current && (usersRef.id_usuario.current.value = '');
    usersRef.username.current && (usersRef.username.current.value = '');
    usersRef.correo.current && (usersRef.correo.current.value = '');
    usersRef.clave.current && (usersRef.clave.current.value = '');
    usersRef.estado.current && (usersRef.estado.current.value = '');
    usersRef.rol.current && (usersRef.rol.current.value = '');
  };
};
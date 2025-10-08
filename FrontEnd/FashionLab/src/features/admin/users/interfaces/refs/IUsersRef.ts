export interface IUsersRef {
  id_usuario: React.RefObject<HTMLInputElement | null>;
  username: React.RefObject<HTMLInputElement | null>;
  correo: React.RefObject<HTMLInputElement | null>;
  clave: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
  rol: React.RefObject<HTMLInputElement | null>;
}
export interface IClientsRef {
  id_cliente: React.RefObject<HTMLInputElement | null>;
  tipo_documento: React.RefObject<HTMLSelectElement | null>;
  documento: React.RefObject<HTMLInputElement | null>;
  nombre: React.RefObject<HTMLInputElement | null>;
  apellido: React.RefObject<HTMLInputElement | null>;
  telefono: React.RefObject<HTMLInputElement | null>;
  correo: React.RefObject<HTMLInputElement | null>;
  clave: React.RefObject<HTMLInputElement | null>;
  avatar: React.RefObject<HTMLInputElement | null>;
  saldo: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

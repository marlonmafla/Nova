export interface IClientsModel {
  id_cliente: number;
  tipo_documento: string;
  documento: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
  clave: string;
  avatar: string;
  saldo: number;
  estado: boolean;
};
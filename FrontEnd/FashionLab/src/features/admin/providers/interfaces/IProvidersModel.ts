export interface IProvidersModel {
  id_proveedor: number;
  tipo_persona: string;
  razon_social: string;
  tipo_documento: string;
  documento: number;
  contacto?: string;
  correo: string;
  telefono: number;
  pais: string;
  departamento: string;
  ciudad: string;
  direccion: string;
  estado: boolean;
}

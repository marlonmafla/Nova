// Shared
import { enumDocumentType } from '@/shared/interfaces/DTOs/enumDocumentType';

export interface IProvidersDTO {
  tipo_persona: string;
  razon_social: string;
  tipo_documento: enumDocumentType;
  documento: string;
  contacto?: string;
  correo: string;
  telefono: string;
  pais: string;
  departamento: string;
  ciudad: string;
  direccion: string;
  estado?: boolean;
}

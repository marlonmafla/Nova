// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

export interface ISendProviderDTO {
  tipo_persona: string;
  razon_social: string;
  tipo_documento: enumDocumentType;
  documento: string;
  contacto: string;
  correo: string;
  telefono: string;
  pais: string;
  departamento: string;
  ciudad: string;
  direccion: string;
}

export interface IProvidersRef {
  id_proveedor: React.RefObject<HTMLInputElement | null>;
  tipo_persona: React.RefObject<HTMLSelectElement | null>;
  tipo_documento: React.RefObject<HTMLSelectElement | null>;
  documento: React.RefObject<HTMLInputElement | null>;
  razon_social: React.RefObject<HTMLInputElement | null>;
  contacto: React.RefObject<HTMLInputElement | null>;
  correo: React.RefObject<HTMLInputElement | null>;
  telefono: React.RefObject<HTMLInputElement | null>;
  pais: React.RefObject<HTMLInputElement | null>;
  departamento: React.RefObject<HTMLInputElement | null>;
  ciudad: React.RefObject<HTMLInputElement | null>;
  direccion: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

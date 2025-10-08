export interface IPurchasesRef {
  codigo_compra: React.RefObject<HTMLInputElement | null>;
  fecha_compra: React.RefObject<HTMLInputElement | null>;
  fecha_registro: React.RefObject<HTMLInputElement | null>;
  id_proveedor: React.RefObject<HTMLSelectElement | null>;
  total: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

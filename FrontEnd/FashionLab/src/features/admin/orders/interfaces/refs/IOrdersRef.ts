export interface IOrdersRef {
  codigo_venta: React.RefObject<HTMLInputElement | null>;
  id_cliente: React.RefObject<HTMLSelectElement | null>;
  fecha_venta: React.RefObject<HTMLInputElement | null>;
  total: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

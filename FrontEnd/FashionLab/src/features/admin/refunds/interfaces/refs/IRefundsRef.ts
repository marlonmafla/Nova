export interface IRefundsRef {
  codigo_devolucion: React.RefObject<HTMLInputElement | null>;
  codigo_venta: React.RefObject<HTMLSelectElement | null>;
  codigo_venta_details: React.RefObject<HTMLInputElement | null>;
  fecha_devolucion: React.RefObject<HTMLInputElement | null>;
  total: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

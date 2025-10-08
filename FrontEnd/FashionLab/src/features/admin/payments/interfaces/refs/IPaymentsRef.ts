export interface IPaymentsRef {
  codigo_abono: React.RefObject<HTMLInputElement | null>;
  codigo_venta: React.RefObject<HTMLInputElement | null>;
  fecha_abono: React.RefObject<HTMLInputElement | null>;
  monto: React.RefObject<HTMLInputElement | null>;
  comprobante_pago: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

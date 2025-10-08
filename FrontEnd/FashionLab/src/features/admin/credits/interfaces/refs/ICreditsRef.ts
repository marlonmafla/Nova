export interface ICreditsRef {
  codigo_cartera: React.RefObject<HTMLInputElement | null>;
  codigo_venta: React.RefObject<HTMLInputElement | null>;
  fecha_emision: React.RefObject<HTMLInputElement | null>;
  saldo_pagar: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
}

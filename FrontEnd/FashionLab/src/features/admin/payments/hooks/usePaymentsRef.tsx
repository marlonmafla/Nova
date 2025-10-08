// React
import { useRef } from 'react';

// Referencias para los campos de los abonos en el formulario
export const usePaymentsRef = () => {
  return {
    codigo_abono: useRef<HTMLInputElement | null>(null),
    codigo_venta: useRef<HTMLInputElement | null>(null),
    fecha_abono: useRef<HTMLInputElement | null>(null),
    monto: useRef<HTMLInputElement | null>(null),
    comprobante_pago: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };
};

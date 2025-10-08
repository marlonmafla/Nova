// React
import { useRef } from 'react';

export const usePurchasesRef = () => {
  return {
    codigo_compra: useRef<HTMLInputElement | null>(null),
    fecha_compra: useRef<HTMLInputElement | null>(null),
    fecha_registro: useRef<HTMLInputElement | null>(null),
    id_proveedor: useRef<HTMLSelectElement | null>(null),
    total: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };
};

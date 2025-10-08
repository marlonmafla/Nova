// React
import { useRef } from 'react';

// Referencias para los campos de los productos en el formulario
export const useProductsRef = () => {
  return {
    codigo_productos: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLInputElement | null>(null),
    precio_unitario: useRef<HTMLInputElement | null>(null),
    stock: useRef<HTMLInputElement | null>(null),
    margen_detail: useRef<HTMLInputElement | null>(null),
    margen_mayorista: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
    tipo_venta: useRef<HTMLSelectElement | null>(null),
    codigo_marca: useRef<HTMLInputElement | null>(null),
    codigo_categoria: useRef<HTMLInputElement | null>(null),
    referencia: useRef<HTMLInputElement | null>(null),
    total: useRef<HTMLInputElement | null>(null),
  };
};

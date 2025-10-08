// React
import { useRef } from 'react';

// Referencias para los campos de los proveedores en el formulario
export const useCategoryRef = () => {
  return {
   codigo_categoria: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLInputElement | null>(null),
    descripcion: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };
};

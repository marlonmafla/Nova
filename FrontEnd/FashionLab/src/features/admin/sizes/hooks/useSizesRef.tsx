// React
import { useRef } from 'react';

// Referencias para los campos de los tamaños en el formulario
export const useSizesRef = () => {
  return {
    codigo_tallas: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLSelectElement | HTMLInputElement | null>(null),
    categoria: useRef<HTMLSelectElement | null>(null),
    medidas: useRef<HTMLInputElement | null>(null),
    talla_numerica: useRef<HTMLInputElement | null>(null),
    equivalencia_internacional: useRef<HTMLInputElement | null>(null),
    descripcion: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLSelectElement | null>(null),
    genero: useRef<HTMLSelectElement | null>(null),
  };
};

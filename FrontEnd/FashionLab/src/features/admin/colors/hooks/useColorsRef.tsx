// React
import { useRef } from 'react';

// Referencias para los campos de los colores en el formulario
export const useColorsRef = () => {
  return {
    codigo_color: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLInputElement | null>(null),
    valor_hex: useRef<HTMLInputElement | null>(null),
    valor_rgb: useRef<HTMLInputElement | null>(null),
    brillo: useRef<HTMLInputElement | null>(null),
    descripcion: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLSelectElement | null>(null),
    temporada: useRef<HTMLSelectElement | null>(null),
  };
};

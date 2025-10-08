// React
import { useRef } from 'react';

// Referencias para los campos de las marcas en el formulario
export const useBrandsRef = () => {
  return {
    codigo_marcas: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLInputElement | null>(null),
    logo_url: useRef<HTMLInputElement | null>(null),
    sitio_web: useRef<HTMLInputElement | null>(null),
    pais_origen: useRef<HTMLSelectElement | null>(null),
    categoria_principal: useRef<HTMLSelectElement | null>(null),
    rango_precio: useRef<HTMLSelectElement | null>(null),
    descripcion: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLSelectElement | null>(null),
    email_contacto: useRef<HTMLInputElement | null>(null),
    telefono: useRef<HTMLInputElement | null>(null),
  };
};

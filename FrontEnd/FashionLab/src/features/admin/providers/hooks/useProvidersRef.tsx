// React
import { useRef } from 'react';

// Referencias para los campos de los proveedores en el formulario
export const useProvidersRef = () => {
  return {
    id_proveedor: useRef<HTMLInputElement | null>(null),
    tipo_persona: useRef<HTMLSelectElement | null>(null),
    razon_social: useRef<HTMLInputElement | null>(null),
    tipo_documento: useRef<HTMLSelectElement | null>(null),
    documento: useRef<HTMLInputElement | null>(null),
    contacto: useRef<HTMLInputElement | null>(null),
    correo: useRef<HTMLInputElement | null>(null),
    telefono: useRef<HTMLInputElement | null>(null),
    pais: useRef<HTMLInputElement | null>(null),
    departamento: useRef<HTMLInputElement | null>(null),
    ciudad: useRef<HTMLInputElement | null>(null),
    direccion: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };
};

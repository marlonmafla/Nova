// React
import { useRef } from 'react';

// Referencias para los campos de los usuarios en el formulario
export const useUsersRef = () => {
  return {
    id_usuario: useRef<HTMLInputElement | null>(null),
    username: useRef<HTMLInputElement | null>(null),
    correo: useRef<HTMLInputElement | null>(null),
    clave: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
    rol: useRef<HTMLInputElement | null>(null),
  };
};
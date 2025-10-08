// Colors
import { useColorsRef } from '@/features/admin/colors/hooks/useColorsRef';

// Metodo para vaciar las referencias de colorRef con los datos del color
export const useEmptyTheColorsRef = () => {
  const colorsRef = useColorsRef();

  return () => {
    colorsRef.codigo_color.current && (colorsRef.codigo_color.current.value = '');
    colorsRef.nombre.current && (colorsRef.nombre.current.value = '');
  };
};

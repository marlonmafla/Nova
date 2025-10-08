// Sizes
import { useSizesRef } from '@/features/admin/sizes/hooks/useSizesRef';

// Metodo para vaciar las referencias de sizeRef con los datos del tamaño
export const useEmptyTheSizesRef = () => {
  const sizesRef = useSizesRef();

  return () => {
    sizesRef.codigo_tallas.current && (sizesRef.codigo_tallas.current.value = '');
    sizesRef.nombre.current && (sizesRef.nombre.current.value = '');
  };
};

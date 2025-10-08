// Brands
import { useBrandsRef } from '@/features/admin/brands/hooks/useBrandsRef';

// Metodo para vaciar las referencias de brandRef con los datos de la marca
export const useEmptyTheBrandsRef = () => {
  const brandsRef = useBrandsRef();

  return () => {
    brandsRef.codigo_marcas.current && (brandsRef.codigo_marcas.current.value = '');
    brandsRef.nombre.current && (brandsRef.nombre.current.value = '');
  };
};

// Providers
import { useCategoryRef } from '@/features/admin/category/hooks/useCategoryRef';

// Metodo para vaciar las referencias de providerRef con los datos del proveedor
export const useEmptyTheCategoryRef = () => {
  const categoryRef = useCategoryRef();

  return () => {
    categoryRef.codigo_categoria.current && (categoryRef.codigo_categoria.current.value = '');
    categoryRef.nombre.current && (categoryRef.nombre.current.value = '');
    categoryRef.descripcion.current && (categoryRef.descripcion.current.value = '');
    categoryRef.estado.current && (categoryRef.estado.current.value = '');
  };
};

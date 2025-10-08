// Products
import { useProductsRef } from '@/features/admin/products/hooks/useProductsRef';

// Metodo para vaciar las referencias de productRef con los datos del producto
export const useEmptyTheProductsRef = () => {
  const productsRef = useProductsRef();

  return () => {
    productsRef.codigo_productos.current && (productsRef.codigo_productos.current.value = '');
    productsRef.nombre.current && (productsRef.nombre.current.value = '');
    productsRef.precio_unitario.current && (productsRef.precio_unitario.current.value = '');
    productsRef.stock.current && (productsRef.stock.current.value = '');
    productsRef.margen_detail.current && (productsRef.margen_detail.current.value = '');
    productsRef.margen_mayorista.current && (productsRef.margen_mayorista.current.value = '');
    productsRef.estado.current && (productsRef.estado.current.value = '');
    productsRef.codigo_marca.current && (productsRef.codigo_marca.current.value = '');
    productsRef.codigo_categoria.current && (productsRef.codigo_categoria.current.value = '');
    productsRef.referencia.current && (productsRef.referencia.current.value = '');
    productsRef.total.current && (productsRef.total.current.value = '');
  };
};

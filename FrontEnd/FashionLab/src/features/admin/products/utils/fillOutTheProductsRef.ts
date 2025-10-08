// Products
import { IProductsModel } from '@/features/admin/products/models/IProductsModel';
import { IProductsRef } from '@/features/admin/products/interfaces/refs/IProductsRef';

// Metodo para llenar las referencias de productRef con los datos del producto
export const fillOutTheProductsRef = (product: IProductsModel, productsRef: IProductsRef) => {
  productsRef.codigo_productos.current &&
    (productsRef.codigo_productos.current.value = String(product.codigo_productos) ?? null);
  productsRef.nombre.current &&
    (productsRef.nombre.current.value = product.nombre ?? null);
  productsRef.precio_unitario.current &&
    (productsRef.precio_unitario.current.value = String(product.precio_unitario) ?? null);
  productsRef.stock.current && (productsRef.stock.current.value = String(product.stock) ?? null);
  productsRef.margen_detail.current &&
    (productsRef.margen_detail.current.value = String(product.margen_detail) ?? null);
  productsRef.margen_mayorista.current &&
    (productsRef.margen_mayorista.current.value = String(product.margen_mayorista) ?? null);
  // tipo_venta
  productsRef.tipo_venta.current &&
    (productsRef.tipo_venta.current.value = product.tipo_venta ?? '');
  productsRef.estado.current && (productsRef.estado.current.value = product.estado ?? null);
  productsRef.codigo_marca.current &&
    (productsRef.codigo_marca.current.value = String(product.codigo_marca) ?? null);
  productsRef.codigo_categoria.current &&
    (productsRef.codigo_categoria.current.value = String(product.codigo_categoria) ?? null);
  productsRef.referencia.current &&
    (productsRef.referencia.current.value = product.referencia ?? null);
  productsRef.referencia.current &&
  (productsRef.referencia.current.value = product.referencia ?? null);

};
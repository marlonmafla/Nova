// Products
import { IProductsRef } from '@/features/admin/products/interfaces/refs/IProductsRef';
import { ISendProductsDTO } from '@/features/admin/products/interfaces/DTOs/ISendProductsDTO';
// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

// Metodo para obtener los valores de las referencias
export const getValuesFromProductsRef = (productsRef: IProductsRef) => {
  const codigo_productos = productsRef.codigo_productos.current?.value.trim() || '';
  const nombre = productsRef.nombre.current?.value.trim() || '';
  const precio_unitario = productsRef.precio_unitario.current?.value.trim() || '';
  const stock = productsRef.stock.current?.value.trim() || '';
  const margen_detail = productsRef.margen_detail.current?.value.trim() || '';
  const margen_mayorista = productsRef.margen_mayorista.current?.value.trim() || '';
  const tipo_venta = productsRef.tipo_venta.current?.value.trim() || '';
  const estado = productsRef.estado.current?.value.trim() || '';
  const codigo_marca = productsRef.codigo_marca.current?.value.trim() || '';
  const codigo_categoria = productsRef.codigo_categoria.current?.value.trim() || '';
  const referencia = productsRef.referencia.current?.value.trim() || '';
  const total= Number(precio_unitario) + (Number(precio_unitario) * Number(margen_detail) / 100);

  const productData: ISendProductsDTO = {
    codigo_productos,
    nombre,
    precio_unitario,
    stock,
    margen_detail,
    margen_mayorista,
    tipo_venta,
    estado,
    codigo_marca,
    codigo_categoria,
    referencia,
    total
    
    
  
  };

  return productData;
};
// Brands
import { IBrandsRef } from '@/features/admin/brands/interfaces/refs/IBrandsRef';
import { ISendBrandsDTO } from '@/features/admin/brands/interfaces/DTOs/ISendBrandsDTO';
// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

// Metodo para obtener los valores de las referencias
export const getValuesFromBrandsRef = (brandsRef: IBrandsRef) => {
  const  codigo_marcas = brandsRef.codigo_marcas.current?.value.trim() || '';
  const nombre = brandsRef.nombre.current?.value.trim() || '';

  const brandData: ISendBrandsDTO = {
    codigo_marcas,
    nombre,
  };

  return brandData;
};
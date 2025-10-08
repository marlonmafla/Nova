// Brands
import { IBrandsModel } from '@/features/admin/brands/models/IBrandsModel';
import { IBrandsRef } from '@/features/admin/brands/interfaces/refs/IBrandsRef';

// Metodo para llenar las referencias de brandRef con los datos de la marca
export const fillOutTheBrandsRef = (brands: IBrandsModel, brandsRef: IBrandsRef) => {
  brandsRef.codigo_marcas.current &&
    (brandsRef.codigo_marcas.current.value = String(brands.codigo_marcas) ?? null);
  brandsRef.nombre.current &&
    (brandsRef.nombre.current.value = brands.nombre ?? null);
};
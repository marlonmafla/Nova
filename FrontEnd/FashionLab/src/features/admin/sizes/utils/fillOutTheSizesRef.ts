// Providers
import { ISizesModel } from '@/features/admin/sizes/models/ISizesModel';
import { ISizesRef } from '@/features/admin/sizes/interfaces/refs/ISizesRef';

// Metodo para llenar las referencias de sizesRef con los datos del tamaño
export const fillOutTheSizesRef = (size: ISizesModel, sizesRef: ISizesRef) => {
  if (sizesRef.codigo_tallas.current) {
    sizesRef.codigo_tallas.current.value = String(size.id ?? '');
  }
  if (sizesRef.nombre.current) {
    sizesRef.nombre.current.value = size.name ?? '';
  }
  if (sizesRef.descripcion?.current) {
    sizesRef.descripcion.current.value = size.description ?? '';
  }
};
// Sizes
import { ISizesRef } from '@/features/admin/sizes/interfaces/refs/ISizesRef';
import { ISendSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/ISendSizesDTO';

// Metodo para obtener los valores de las referencias
export const getValuesFromSizesRef = (sizesRef: ISizesRef): ISendSizesDTO => {
  const name = sizesRef.nombre.current?.value.trim() || '';
  const description = sizesRef.descripcion?.current?.value?.trim() || undefined;

  const sizeData: ISendSizesDTO = {
    name,
    description,
  };

  return sizeData;
};
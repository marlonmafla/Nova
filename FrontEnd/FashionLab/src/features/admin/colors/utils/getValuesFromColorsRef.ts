// Colors
import { IColorsRef } from '@/features/admin/colors/interfaces/refs/IColorsRef';
import { ISendColorsDTO } from '@/features/admin/colors/interfaces/DTOs/ISendColorsDTO';
// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

// Metodo para obtener los valores de las referencias
export const getValuesFromColorsRef = (colorsRef: IColorsRef) => {
  const codigo_color = colorsRef.codigo_color.current?.value.trim() || '';
  const nombre = colorsRef.nombre.current?.value.trim() || '';

  const colorData: ISendColorsDTO = {
    codigo_color,
    nombre,
  };

  return colorData;
};
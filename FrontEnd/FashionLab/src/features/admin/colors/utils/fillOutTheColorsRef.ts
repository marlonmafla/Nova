// Providers
import { IColorsModel } from '@/features/admin/colors/models/IColorsModel';
import { IColorsRef } from '@/features/admin/colors/interfaces/refs/IColorsRef';

// Metodo para llenar las referencias de providerRef con los datos del proveedor
export const fillOutTheColorsRef = (colors: IColorsModel, colorsRef: IColorsRef) => {
  colorsRef.codigo_color.current &&
    (colorsRef.codigo_color.current.value = String(colors.codigo_color) ?? null);
  colorsRef.nombre.current &&
    (colorsRef.nombre.current.value = colors.nombre ?? null);

};

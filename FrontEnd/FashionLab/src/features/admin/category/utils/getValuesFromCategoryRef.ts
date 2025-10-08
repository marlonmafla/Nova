// Categories
import { ICategoryRef } from '@/features/admin/category/interfaces/refs/ICategoryRef';
import { ISendCategoryDTO } from '@/features/admin/category/interfaces/DTOs/ISendCategoryDTO';

// Metodo para obtener los valores de las referencias
export const getValuesFromCategoryRef = (categoryRef: ICategoryRef) => {
  const nombre = categoryRef.nombre.current?.value.trim() || '';

  const categoryData: ISendCategoryDTO = {
    nombre,
  };

  return categoryData;
};
// Categories
import { ICategoryRef } from '@/features/admin/category/interfaces/refs/ICategoryRef';
// Shared
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de las categorias
export const validateCategoryData = (categoryRef: ICategoryRef) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(categoryRef.nombre.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El nombre de la categoria es obligatorio', () => '');

  return true;
};
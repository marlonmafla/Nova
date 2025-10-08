// Categories
import { ICategoryModel } from '@/features/admin/category/models/ICategoryModel';
import { ICategoryRef } from '@/features/admin/category/interfaces/refs/ICategoryRef';

// Metodo para llenar las referencias de categoryRef con los datos de la categoria
export const fillOutTheCategoryRef = (category: ICategoryModel, categoryRef: ICategoryRef) => {
  categoryRef.codigo_categoria.current &&
    (categoryRef.codigo_categoria.current.value = String(category.codigo_categoria) ?? null);
  categoryRef.nombre.current &&
    (categoryRef.nombre.current.value = category.nombre ?? null);
  categoryRef.descripcion.current &&
    (categoryRef.descripcion.current.value = category.descripcion?? null);
  categoryRef.estado.current &&
    (categoryRef.estado.current.value = String(category.estado) ?? null);
};
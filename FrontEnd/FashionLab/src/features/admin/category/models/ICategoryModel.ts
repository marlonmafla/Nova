// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

export interface ICategoryModel {
  id?: string;
  codigo_categoria?: string;
  nombre: string;
  descripcion?: string;
  imagen?: string;
  estado: 'activo' | 'inactivo';
  fecha_creacion?: string;
  fecha_actualizacion?: string;
  productos_count?: number;
  color_categoria?: string;
  icono?: string;
  orden?: number;
  categoria_padre_id?: string;
  subcategorias?: ICategoryModel[];
}

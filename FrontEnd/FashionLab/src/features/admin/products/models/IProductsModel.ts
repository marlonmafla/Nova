// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

export interface IProductsModel {
  id?: number;
  codigo_productos: string;
  nombre: string;
  descripcion?: string;
  precio_unitario: number;
  precio_descuento?: number;
  stock: number;
  stock_minimo?: number;
  margen_detail: number;
  margen_mayorista: number;
  tipo_venta?: 'detalle' | 'mayorista';
  estado: 'activo' | 'inactivo' | 'agotado';
  codigo_marca: number;
  codigo_categoria: number;
  codigo_talla?: number;
  codigo_color?: number;
  referencia: string;
  imagen_url?: string;
  imagenes?: string[];
  peso?: number;
  dimensiones?: {
    largo: number;
    ancho: number;
    alto: number;
  };
  fecha_creacion?: Date;
  fecha_actualizacion?: Date;
  destacado?: boolean;
  descuento_porcentaje?: number;
  tags?: string[];
  total?: number;
}

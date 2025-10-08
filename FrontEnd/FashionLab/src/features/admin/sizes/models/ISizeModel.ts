export interface ISizeModel {
  id?: string;
  codigo_talla?: string;
  nombre: string;
  abreviacion: string;
  descripcion?: string;
  estado: 'activo' | 'inactivo';
  fecha_creacion?: string;
  fecha_actualizacion?: string;
  productos_count?: number;
  categoria_id?: string;
  tipo_talla: 'ropa' | 'calzado' | 'accesorios' | 'universal';
  sistema_medida: 'internacional' | 'us' | 'eu' | 'uk' | 'cm' | 'pulgadas';
  orden?: number;
  equivalencias?: {
    internacional?: string;
    us?: string;
    eu?: string;
    uk?: string;
    cm?: string;
    pulgadas?: string;
  };
  medidas?: {
    pecho?: string;
    cintura?: string;
    cadera?: string;
    largo?: string;
    ancho?: string;
    alto?: string;
  };
  genero?: 'masculino' | 'femenino' | 'unisex' | 'infantil';
  rango_edad?: 'adulto' | 'joven' | 'niño' | 'bebe';
  es_popular?: boolean;
  color_identificacion?: string;
  icono?: string;
  tags?: string[];
}

export interface ISizeFormData extends Omit<ISizeModel, 'id' | 'fecha_creacion' | 'fecha_actualizacion' | 'productos_count'> {
  // Campos adicionales para el formulario si son necesarios
}

export interface ISizeFilters {
  search?: string;
  estado?: 'all' | 'activo' | 'inactivo';
  tipo_talla?: 'all' | 'ropa' | 'calzado' | 'accesorios' | 'universal';
  sistema_medida?: 'all' | 'internacional' | 'us' | 'eu' | 'uk' | 'cm' | 'pulgadas';
  genero?: 'all' | 'masculino' | 'femenino' | 'unisex' | 'infantil';
  rango_edad?: 'all' | 'adulto' | 'joven' | 'niño' | 'bebe';
  es_popular?: boolean | null;
}

export interface ISizeStats {
  total: number;
  activos: number;
  inactivos: number;
  populares: number;
  por_tipo: {
    ropa: number;
    calzado: number;
    accesorios: number;
    universal: number;
  };
  por_sistema: {
    internacional: number;
    us: number;
    eu: number;
    uk: number;
    cm: number;
    pulgadas: number;
  };
  por_genero: {
    masculino: number;
    femenino: number;
    unisex: number;
    infantil: number;
  };
}
export interface IColorModel {
  id?: string;
  codigo_color?: string;
  nombre: string;
  valor_hex: string;
  valor_rgb?: string;
  descripcion?: string;
  estado: 'activo' | 'inactivo';
  fecha_creacion?: string;
  fecha_actualizacion?: string;
  productos_count?: number;
  categoria_id?: string;
  es_popular?: boolean;
  orden?: number;
  temporada?: 'primavera' | 'verano' | 'otoño' | 'invierno' | 'todo_año';
  tipo_color?: 'basico' | 'tendencia' | 'clasico' | 'especial';
  brillo?: 'mate' | 'brillante' | 'metalico' | 'perlado';
  imagen_muestra?: string;
  colores_combinables?: string[];
  tags?: string[];
}

export interface IColorFormData extends Omit<IColorModel, 'id' | 'fecha_creacion' | 'fecha_actualizacion' | 'productos_count'> {
  // Campos adicionales para el formulario si son necesarios
}

export interface IColorFilters {
  search?: string;
  estado?: 'all' | 'activo' | 'inactivo';
  temporada?: 'all' | 'primavera' | 'verano' | 'otoño' | 'invierno' | 'todo_año';
  tipo_color?: 'all' | 'basico' | 'tendencia' | 'clasico' | 'especial';
  es_popular?: boolean | null;
}

export interface IColorStats {
  total: number;
  activos: number;
  inactivos: number;
  populares: number;
  por_temporada: {
    primavera: number;
    verano: number;
    otoño: number;
    invierno: number;
    todo_año: number;
  };
  por_tipo: {
    basico: number;
    tendencia: number;
    clasico: number;
    especial: number;
  };
}
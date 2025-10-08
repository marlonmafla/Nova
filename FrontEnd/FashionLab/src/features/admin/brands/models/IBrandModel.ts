export interface IBrandModel {
  id: string;
  codigo_marca?: string;
  nombre: string;
  descripcion?: string;
  logo?: string;
  imagen_banner?: string;
  estado: 'activo' | 'inactivo';
  fecha_creacion?: string;
  fecha_actualizacion?: string;
  productos_count?: number;
  
  // Información de la marca
  pais_origen?: string;
  año_fundacion?: number;
  sitio_web?: string;
  email_contacto?: string;
  telefono_contacto?: string;
  
  // Características de la marca
  categoria_principal?: 'ropa' | 'calzado' | 'accesorios' | 'deportiva' | 'formal' | 'casual' | 'lujo' | 'infantil';
  segmento_mercado?: 'premium' | 'medio' | 'economico' | 'lujo';
  genero_objetivo?: 'masculino' | 'femenino' | 'unisex' | 'infantil';
  rango_edad?: 'infantil' | 'juvenil' | 'adulto' | 'senior' | 'todos';
  
  // Configuración visual
  color_primario?: string;
  color_secundario?: string;
  fuente_tipografia?: string;
  
  // Configuración de negocio
  es_exclusiva?: boolean;
  es_premium?: boolean;
  es_popular?: boolean;
  descuento_maximo?: number;
  comision_venta?: number;
  
  // Redes sociales
  redes_sociales?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    tiktok?: string;
    youtube?: string;
  };
  
  // Metadatos
  tags?: string[];
  orden?: number;
  slug?: string;
  meta_descripcion?: string;
  meta_keywords?: string[];
}

export interface IBrandFormData {
  codigo_marca?: string;
  nombre: string;
  descripcion?: string;
  logo?: File | string;
  imagen_banner?: File | string;
  estado: 'activo' | 'inactivo';
  
  // Información de la marca
  pais_origen?: string;
  año_fundacion?: number;
  sitio_web?: string;
  email_contacto?: string;
  telefono_contacto?: string;
  
  // Características de la marca
  categoria_principal?: 'ropa' | 'calzado' | 'accesorios' | 'deportiva' | 'formal' | 'casual' | 'lujo' | 'infantil';
  segmento_mercado?: 'premium' | 'medio' | 'economico' | 'lujo';
  genero_objetivo?: 'masculino' | 'femenino' | 'unisex' | 'infantil';
  rango_edad?: 'infantil' | 'juvenil' | 'adulto' | 'senior' | 'todos';
  
  // Configuración visual
  color_primario?: string;
  color_secundario?: string;
  fuente_tipografia?: string;
  
  // Configuración de negocio
  es_exclusiva?: boolean;
  es_premium?: boolean;
  es_popular?: boolean;
  descuento_maximo?: number;
  comision_venta?: number;
  
  // Redes sociales
  facebook?: string;
  instagram?: string;
  twitter?: string;
  tiktok?: string;
  youtube?: string;
  
  // Metadatos
  tags?: string[];
  orden?: number;
  meta_descripcion?: string;
  meta_keywords?: string[];
}

export interface IBrandFilters {
  search?: string;
  estado?: 'all' | 'activo' | 'inactivo';
  categoria_principal?: 'all' | 'ropa' | 'calzado' | 'accesorios' | 'deportiva' | 'formal' | 'casual' | 'lujo' | 'infantil';
  segmento_mercado?: 'all' | 'premium' | 'medio' | 'economico' | 'lujo';
  genero_objetivo?: 'all' | 'masculino' | 'femenino' | 'unisex' | 'infantil';
  rango_edad?: 'all' | 'infantil' | 'juvenil' | 'adulto' | 'senior' | 'todos';
  pais_origen?: string;
  es_exclusiva?: boolean;
  es_premium?: boolean;
  es_popular?: boolean;
  sortBy?: 'nombre' | 'fecha_creacion' | 'productos_count' | 'año_fundacion';
  sortOrder?: 'asc' | 'desc';
}

export interface IBrandStats {
  total: number;
  active: number;
  inactive: number;
  premium: number;
  popular: number;
  exclusive: number;
  totalProducts: number;
  byCategory: {
    ropa: number;
    calzado: number;
    accesorios: number;
    deportiva: number;
    formal: number;
    casual: number;
    lujo: number;
    infantil: number;
  };
  bySegment: {
    premium: number;
    medio: number;
    economico: number;
    lujo: number;
  };
  byCountry: { [key: string]: number };
}
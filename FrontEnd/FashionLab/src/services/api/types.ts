// Interfaces base
export interface BaseEntity {
  created_at?: string;
  updated_at?: string;
}

// Productos
export interface Product extends BaseEntity {
  codigo_producto: string;
  referencia?: string;
  nombre: string;
  descripcion?: string;
  precio_unitario: number;
  estado: boolean;
  imagen_url?: string;
  imagenes: string[];
  imagen_principal?: string;
  categoria_id?: string;
  marca_id?: string;
}

export interface ProductDTO {
  referencia?: string;
  nombre: string;
  descripcion?: string;
  precio_unitario: number;
  estado?: boolean;
  imagen_url?: string;
  imagenes?: string[];
  imagen_principal?: string;
  categoria_id?: string;
  marca_id?: string;
}

// Categorías
export interface Category extends BaseEntity {
  codigo_categoria: string;
  nombre: string;
  descripcion?: string;
  estado: boolean;
}

export interface CategoryDTO {
  nombre: string;
  descripcion?: string;
  estado?: boolean;
}

// Marcas
export interface Brand extends BaseEntity {
  codigo_marca: string;
  nombre: string;
  descripcion?: string;
  estado: boolean;
}

export interface BrandDTO {
  nombre: string;
  descripcion?: string;
  estado?: boolean;
}

// Tallas
export interface Size extends BaseEntity {
  codigo_talla: string;
  nombre: string;
  descripcion?: string;
  estado: boolean;
}

export interface SizeDTO {
  nombre: string;
  descripcion?: string;
  estado?: boolean;
}

// Colores
export interface Color extends BaseEntity {
  codigo_color: string;
  nombre: string;
  codigo_hex?: string;
  estado: boolean;
}

export interface ColorDTO {
  nombre: string;
  codigo_hex?: string;
  estado?: boolean;
}

// Productos con tallas y colores
export interface ProductSizeColor extends BaseEntity {
  codigo_producto_talla_color: string;
  codigo_producto: string;
  codigo_talla: string;
  codigo_color: string;
  stock: number;
  estado: boolean;
  producto?: Product;
  talla?: Size;
  color?: Color;
}

export interface ProductSizeColorDTO {
  codigo_producto: string;
  codigo_talla: string;
  codigo_color: string;
  stock: number;
  estado?: boolean;
}

// Usuarios
export interface User extends BaseEntity {
  codigo_usuario: string;
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  estado: boolean;
  codigo_rol: string;
  rol?: Role;
}

export interface UserDTO {
  nombre: string;
  email: string;
  password: string;
  telefono?: string;
  direccion?: string;
  codigo_rol: string;
  estado?: boolean;
}

// Roles
export interface Role extends BaseEntity {
  codigo_rol: string;
  nombre: string;
  descripcion?: string;
  estado: boolean;
}

export interface RoleDTO {
  nombre: string;
  descripcion?: string;
  estado?: boolean;
}

// Autenticación
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

// Carrito de compras (frontend)
export interface CartItem {
  producto: Product;
  talla: Size;
  color: Color;
  cantidad: number;
  precio_unitario: number;
}

// Respuestas de API
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

// Filtros y búsqueda
export interface ProductFilters {
  categoria_id?: string;
  marca_id?: string;
  precio_min?: number;
  precio_max?: number;
  search?: string;
  estado?: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}
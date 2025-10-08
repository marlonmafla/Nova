import apiClient from './apiConfig';
import {
  Product,
  ProductDTO,
  Category,
  CategoryDTO,
  Brand,
  BrandDTO,
  Size,
  SizeDTO,
  Color,
  ColorDTO,
  ProductSizeColor,
  ProductSizeColorDTO,
  User,
  UserDTO,
  Role,
  RoleDTO,
  LoginRequest,
  LoginResponse,
  ProductFilters,
  PaginationParams,
  PaginatedResponse,
} from './types';

// Productos
export const productsApi = {
  getAll: (filters?: ProductFilters & PaginationParams) =>
    apiClient.get<Product[]>('/products/public', { params: filters }),
  
  getById: (id: string) =>
    apiClient.get<Product>(`/products/${id}`),
  
  create: (data: ProductDTO) =>
    apiClient.post<Product>('/products', data),
  
  update: (id: string, data: ProductDTO) =>
    apiClient.put<Product>(`/products/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/products/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<Product>(`/products/${id}/change-state`),
  
  getFeatured: (limit = 6) =>
    apiClient.get<Product[]>('/products/public', { params: { limit, estado: true } }),
};

// Categorías
export const categoriesApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<Category[]>('/categories', { params }),
  
  getById: (id: string) =>
    apiClient.get<Category>(`/categories/${id}`),
  
  create: (data: CategoryDTO) =>
    apiClient.post<Category>('/categories', data),
  
  update: (id: string, data: CategoryDTO) =>
    apiClient.put<Category>(`/categories/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/categories/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<Category>(`/categories/${id}/change-state`),
};

// Marcas
export const brandsApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<Brand[]>('/brands', { params }),
  
  getById: (id: string) =>
    apiClient.get<Brand>(`/brands/${id}`),
  
  create: (data: BrandDTO) =>
    apiClient.post<Brand>('/brands', data),
  
  update: (id: string, data: BrandDTO) =>
    apiClient.put<Brand>(`/brands/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/brands/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<Brand>(`/brands/${id}/change-state`),
};

// Tallas
export const sizesApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<Size[]>('/sizes', { params }),
  
  getById: (id: string) =>
    apiClient.get<Size>(`/sizes/${id}`),
  
  create: (data: SizeDTO) =>
    apiClient.post<Size>('/sizes', data),
  
  update: (id: string, data: SizeDTO) =>
    apiClient.put<Size>(`/sizes/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/sizes/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<Size>(`/sizes/${id}/change-state`),
};

// Colores
export const colorsApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<Color[]>('/colors', { params }),
  
  getById: (id: string) =>
    apiClient.get<Color>(`/colors/${id}`),
  
  create: (data: ColorDTO) =>
    apiClient.post<Color>('/colors', data),
  
  update: (id: string, data: ColorDTO) =>
    apiClient.put<Color>(`/colors/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/colors/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<Color>(`/colors/${id}/change-state`),
};

// Productos con tallas y colores
export const productSizeColorsApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<ProductSizeColor[]>('/productssizecolors', { params }),
  
  getByProductId: (productId: string) =>
    apiClient.get<ProductSizeColor[]>(`/productssizecolors/product/${productId}`),
  
  getById: (id: string) =>
    apiClient.get<ProductSizeColor>(`/productssizecolors/${id}`),
  
  create: (data: ProductSizeColorDTO) =>
    apiClient.post<ProductSizeColor>('/productssizecolors', data),
  
  update: (id: string, data: ProductSizeColorDTO) =>
    apiClient.put<ProductSizeColor>(`/productssizecolors/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/productssizecolors/${id}`),
  
  updateStock: (id: string, stock: number) =>
    apiClient.patch<ProductSizeColor>(`/productssizecolors/${id}/stock`, { stock }),
};

// Usuarios
export const usersApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<User[]>('/users', { params }),
  
  getById: (id: string) =>
    apiClient.get<User>(`/users/${id}`),
  
  create: (data: UserDTO) =>
    apiClient.post<User>('/users', data),
  
  update: (id: string, data: Partial<UserDTO>) =>
    apiClient.put<User>(`/users/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/users/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<User>(`/users/${id}/change-state`),
};

// Roles
export const rolesApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<Role[]>('/roles', { params }),
  
  getById: (id: string) =>
    apiClient.get<Role>(`/roles/${id}`),
  
  create: (data: RoleDTO) =>
    apiClient.post<Role>('/roles', data),
  
  update: (id: string, data: RoleDTO) =>
    apiClient.put<Role>(`/roles/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/roles/${id}`),
  
  changeState: (id: string) =>
    apiClient.patch<Role>(`/roles/${id}/change-state`),
};

// Autenticación
export const authApi = {
  login: (credentials: LoginRequest) =>
    apiClient.post<LoginResponse>('/auth/login', credentials),
  
  register: (userData: UserDTO) =>
    apiClient.post<User>('/auth/register', userData),
  
  logout: () =>
    apiClient.post('/auth/logout'),
  
  refreshToken: () =>
    apiClient.post<LoginResponse>('/auth/refresh'),
  
  getCurrentUser: () =>
    apiClient.get<User>('/auth/me'),
};

// Exportar todo
export * from './types';
export { default as apiClient } from './apiConfig';
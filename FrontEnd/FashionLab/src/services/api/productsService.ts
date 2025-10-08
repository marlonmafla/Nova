import { apiClient } from './apiConfig';

// Interfaces para el servicio de productos
export interface Product {
  codigo_producto: string;
  referencia?: string;
  nombre: string;
  precio_unitario: number;
  estado: boolean;
  created_at?: string;
  updated_at?: string;
  imagen_url?: string;
  descripcion?: string;
  categoria?: string;
  marca?: string;
}

export interface ProductCreateRequest {
  referencia?: string;
  nombre: string;
  precio_unitario: number;
  estado?: boolean;
  descripcion?: string;
  categoria?: string;
  marca?: string;
}

class ProductsService {
  // Usar rutas relativas al API base configurado en apiClient
  private baseURL = '/products';

  /**
   * Obtiene todos los productos
   */
  async getAllProducts(): Promise<Product[]> {
    try {
      // Endpoint público sin autenticación
      const response = await apiClient.get<Product[]>(`${this.baseURL}/public`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Error al obtener los productos.');
    }
  }

  /**
   * Obtiene un producto por código
   */
  async getProductByCode(codigo: string): Promise<Product> {
    try {
      const response = await apiClient.get<Product>(`${this.baseURL}/${codigo}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error('Error al obtener el producto.');
    }
  }

  /**
   * Crea un nuevo producto
   */
  async createProduct(productData: ProductCreateRequest): Promise<Product> {
    try {
      const response = await apiClient.post<Product>(`${this.baseURL}/`, productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Error al crear el producto.');
    }
  }

  /**
   * Actualiza un producto
   */
  async updateProduct(codigo: string, productData: Partial<ProductCreateRequest>): Promise<Product> {
    try {
      const response = await apiClient.put<Product>(`${this.baseURL}/${codigo}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Error al actualizar el producto.');
    }
  }

  /**
   * Elimina un producto
   */
  async deleteProduct(codigo: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseURL}/${codigo}`);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw new Error('Error al eliminar el producto.');
    }
  }

  /**
   * Busca productos por nombre
   */
  async searchProducts(query: string): Promise<Product[]> {
    try {
      const response = await apiClient.get<Product[]>(`${this.baseURL}/search`, {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching products:', error);
      throw new Error('Error al buscar productos.');
    }
  }
}

export const productsService = new ProductsService();
export default productsService;
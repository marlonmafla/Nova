import { apiClient } from './apiConfig';

// Interfaces para el servicio de tallas
export interface Size {
  id: string;
  name: string;
  description?: string;
  state: boolean;
}

export interface SizeCreateRequest {
  name: string;
  description?: string;
}

class SizesService {
  private baseURL = '/sizes';

  /**
   * Obtiene todas las tallas activas
   */
  async getAllSizes(): Promise<Size[]> {
    try {
      const response = await apiClient.get<Size[]>(`${this.baseURL}/`);
      return response.data.filter(size => size.state);
    } catch (error) {
      console.error('Error fetching sizes:', error);
      throw new Error('Error al obtener las tallas.');
    }
  }

  /**
   * Obtiene una talla por ID
   */
  async getSizeById(sizeId: string): Promise<Size> {
    try {
      const response = await apiClient.get<Size>(`${this.baseURL}/${sizeId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching size:', error);
      throw new Error('Error al obtener la talla.');
    }
  }

  /**
   * Crea una nueva talla
   */
  async createSize(sizeData: SizeCreateRequest): Promise<Size> {
    try {
      const response = await apiClient.post<Size>(`${this.baseURL}/`, sizeData);
      return response.data;
    } catch (error) {
      console.error('Error creating size:', error);
      throw new Error('Error al crear la talla.');
    }
  }

  /**
   * Actualiza una talla
   */
  async updateSize(sizeId: string, sizeData: Partial<SizeCreateRequest>): Promise<Size> {
    try {
      const response = await apiClient.put<Size>(`${this.baseURL}/${sizeId}`, sizeData);
      return response.data;
    } catch (error) {
      console.error('Error updating size:', error);
      throw new Error('Error al actualizar la talla.');
    }
  }

  /**
   * Elimina una talla (soft delete)
   */
  async deleteSize(sizeId: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseURL}/${sizeId}`);
    } catch (error) {
      console.error('Error deleting size:', error);
      throw new Error('Error al eliminar la talla.');
    }
  }
}

export const sizesService = new SizesService();
export default sizesService;
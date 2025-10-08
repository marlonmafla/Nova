import { apiClient } from './apiConfig';

// Interfaces para el servicio de colores
export interface Color {
  id: string;
  name: string;
  hex_code: string;
  description?: string;
  state: boolean;
}

export interface ColorCreateRequest {
  name: string;
  hex_code: string;
  description?: string;
}

class ColorsService {
  private baseURL = '/colors';

  /**
   * Obtiene todos los colores activos
   */
  async getAllColors(): Promise<Color[]> {
    try {
      const response = await apiClient.get<Color[]>(`${this.baseURL}/`);
      return response.data.filter(color => color.state);
    } catch (error) {
      console.error('Error fetching colors:', error);
      throw new Error('Error al obtener los colores.');
    }
  }

  /**
   * Obtiene un color por ID
   */
  async getColorById(colorId: string): Promise<Color> {
    try {
      const response = await apiClient.get<Color>(`${this.baseURL}/${colorId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching color:', error);
      throw new Error('Error al obtener el color.');
    }
  }

  /**
   * Crea un nuevo color
   */
  async createColor(colorData: ColorCreateRequest): Promise<Color> {
    try {
      const response = await apiClient.post<Color>(`${this.baseURL}/`, colorData);
      return response.data;
    } catch (error) {
      console.error('Error creating color:', error);
      throw new Error('Error al crear el color.');
    }
  }

  /**
   * Actualiza un color
   */
  async updateColor(colorId: string, colorData: Partial<ColorCreateRequest>): Promise<Color> {
    try {
      const response = await apiClient.put<Color>(`${this.baseURL}/${colorId}`, colorData);
      return response.data;
    } catch (error) {
      console.error('Error updating color:', error);
      throw new Error('Error al actualizar el color.');
    }
  }

  /**
   * Elimina un color (soft delete)
   */
  async deleteColor(colorId: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseURL}/${colorId}`);
    } catch (error) {
      console.error('Error deleting color:', error);
      throw new Error('Error al eliminar el color.');
    }
  }
}

export const colorsService = new ColorsService();
export default colorsService;
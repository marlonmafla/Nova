import { apiClient } from './apiConfig';

// Interfaces para el servicio de cupones
export interface Coupon {
  id: string;
  codigo: string;
  descripcion: string;
  tipo_descuento: 'porcentaje' | 'monto_fijo';
  valor_descuento: number;
  fecha_inicio: string;
  fecha_fin: string;
  usos_maximos: number;
  usos_actuales: number;
  estado: boolean;
  created_at: string;
  updated_at: string;
}

export interface CouponCreateRequest {
  codigo: string;
  descripcion: string;
  tipo_descuento: 'porcentaje' | 'monto_fijo';
  valor_descuento: number;
  fecha_inicio: string;
  fecha_fin: string;
  usos_maximos: number;
}

export interface CouponValidationResponse {
  valid: boolean;
  coupon?: Coupon;
  discount_amount?: number;
  message: string;
}

class CouponsService {
  private baseURL = '/api/coupons';

  /**
   * Obtiene todos los cupones
   */
  async getAllCoupons(): Promise<Coupon[]> {
    try {
      const response = await apiClient.get<Coupon[]>(`${this.baseURL}/`);
      return response.data;
    } catch (error) {
      console.error('Error fetching coupons:', error);
      throw new Error('Error al obtener los cupones.');
    }
  }

  /**
   * Obtiene un cupón por ID
   */
  async getCouponById(id: string): Promise<Coupon> {
    try {
      const response = await apiClient.get<Coupon>(`${this.baseURL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching coupon:', error);
      throw new Error('Error al obtener el cupón.');
    }
  }

  /**
   * Valida un cupón por código
   */
  async validateCoupon(codigo: string, totalAmount: number): Promise<CouponValidationResponse> {
    try {
      const response = await apiClient.post<CouponValidationResponse>(`${this.baseURL}/validate`, {
        codigo,
        total_amount: totalAmount
      });
      return response.data;
    } catch (error) {
      console.error('Error validating coupon:', error);
      return {
        valid: false,
        message: 'Error al validar el cupón'
      };
    }
  }

  /**
   * Crea un nuevo cupón
   */
  async createCoupon(couponData: CouponCreateRequest): Promise<Coupon> {
    try {
      const response = await apiClient.post<Coupon>(`${this.baseURL}/`, couponData);
      return response.data;
    } catch (error) {
      console.error('Error creating coupon:', error);
      throw new Error('Error al crear el cupón.');
    }
  }

  /**
   * Actualiza un cupón
   */
  async updateCoupon(id: string, couponData: Partial<CouponCreateRequest>): Promise<Coupon> {
    try {
      const response = await apiClient.put<Coupon>(`${this.baseURL}/${id}`, couponData);
      return response.data;
    } catch (error) {
      console.error('Error updating coupon:', error);
      throw new Error('Error al actualizar el cupón.');
    }
  }

  /**
   * Elimina un cupón
   */
  async deleteCoupon(id: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseURL}/${id}`);
    } catch (error) {
      console.error('Error deleting coupon:', error);
      throw new Error('Error al eliminar el cupón.');
    }
  }
}

export const couponsService = new CouponsService();
export default couponsService;
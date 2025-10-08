import { apiClient } from './apiConfig';
import { CartItem } from '@/shared/stores/cartStore';

// Interfaces para el servicio de ventas
export interface SaleProduct {
  product_id: string;
  size_id?: string;
  color_id?: string;
  quantity: number;
  unit_price: number;
  discount: number;
}

export interface SaleCreateRequest {
  client_id: string;
  tipo_venta: 'Venta' | 'Pedido';
  products: SaleProduct[];
  metodo_pago: 'Efectivo' | 'Tarjeta' | 'Transferencia' | 'Credito';
  monto_pagado: number;
  descuento_total: number;
  impuestos: number;
  observaciones?: string;
  direccion_entrega?: string;
  telefono_contacto?: string;
  fecha_entrega_estimada?: string;
}

export interface SaleResponse {
  id: string;
  codigo_venta: string;
  client_id: string;
  tipo_venta: string;
  fecha_venta: string;
  estado: string;
  subtotal: number;
  descuento_total: number;
  impuestos: number;
  total: number;
  metodo_pago: string;
  monto_pagado: number;
  cambio: number;
  observaciones?: string;
  direccion_entrega?: string;
  telefono_contacto?: string;
  client_name?: string;
  client_email?: string;
  client_phone?: string;
  state: boolean;
  created_at: string;
  updated_at: string;
}

export interface CustomerData {
  name: string;
  email: string;
  phone: string;
  address?: string;
}

class SalesService {
  private baseURL = '/sales';

  /**
   * Convierte items del carrito a productos de venta
   */
  private convertCartItemsToSaleProducts(cartItems: CartItem[]): SaleProduct[] {
    return cartItems.map(item => ({
      product_id: item.id,
      color_id: item.selectedColor,
      size_id: item.selectedSize,
      quantity: item.quantity,
      unit_price: item.price,
      discount: 0 // Se puede agregar descuento por producto si es necesario
    }));
  }

  /**
   * Calcula el total de la venta
   */
  private calculateTotal(products: SaleProduct[], descuento_total: number = 0, impuestos: number = 0): number {
    const subtotal = products.reduce((total, product) => {
      return total + ((product.unit_price * product.quantity) - product.discount);
    }, 0);
    
    return subtotal - descuento_total + impuestos;
  }

  /**
   * Crea una venta desde el carrito
   */
  async createSaleFromCart(
    cartItems: CartItem[],
    customerData: CustomerData,
    paymentMethod: 'Efectivo' | 'Tarjeta' | 'Transferencia' | 'Credito',
    saleType: 'Venta' | 'Pedido' = 'Venta',
    totalAmount: number,
    discountAmount: number,
    taxes: number = 0,
    observations?: string
  ): Promise<SaleResponse> {
    try {
      // Obtener o crear cliente
      const clientId = await this.getOrCreateClient(customerData);
      
      // Convertir items del carrito a productos de venta
      const products = this.convertCartItemsToSaleProducts(cartItems);
      
      const saleData: SaleCreateRequest = {
        client_id: clientId,
        tipo_venta: saleType,
        products: products,
        metodo_pago: paymentMethod,
        monto_pagado: totalAmount,
        descuento_total: discountAmount,
        impuestos: taxes,
        observaciones: observations,
        direccion_entrega: customerData.address,
        telefono_contacto: customerData.phone
      };

      const response = await apiClient.post<SaleResponse>(`${this.baseURL}/`, saleData);
      return response.data;
    } catch (error) {
      console.error('Error creating sale:', error);
      throw new Error('Error al procesar la venta.');
    }
  }

  /**
   * Obtiene o crea un cliente
   */
  private async getOrCreateClient(customerData: CustomerData): Promise<string> {
    try {
      // Importar clientsService aquí para evitar dependencias circulares
      const { clientsService } = await import('./clientsService');
      
      // Buscar cliente existente por email
      let client = await clientsService.findClientByEmail(customerData.email);
      
      if (!client) {
        // Crear nuevo cliente
        const [nombre, ...apellidoParts] = customerData.name.split(' ');
        const apellido = apellidoParts.join(' ') || '';
        
        client = await clientsService.createClient({
          tipo_documento: 'CC', // Valor por defecto
          documento: '', // Se puede generar automáticamente o pedir al usuario
          nombre: nombre,
          apellido: apellido,
          telefono: customerData.phone,
          correo: customerData.email
        });
      }
      
      return client.id!;
    } catch (error) {
      console.error('Error getting or creating client:', error);
      throw new Error('Error al procesar los datos del cliente.');
    }
  }

  /**
   * Obtiene todas las ventas
   */
  async getAllSales(skip: number = 0, limit: number = 100): Promise<SaleResponse[]> {
    try {
      const response = await apiClient.get<SaleResponse[]>(`${this.baseURL}?skip=${skip}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching sales:', error);
      throw new Error('Error al obtener las ventas.');
    }
  }

  /**
   * Obtiene una venta por ID
   */
  async getSaleById(saleId: string): Promise<SaleResponse> {
    try {
      const response = await apiClient.get<SaleResponse>(`${this.baseURL}/${saleId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching sale:', error);
      throw new Error('Error al obtener la venta.');
    }
  }

  /**
   * Obtiene ventas por código
   */
  async getSaleByCode(codigo: string): Promise<SaleResponse> {
    try {
      const response = await apiClient.get<SaleResponse>(`${this.baseURL}/code/${codigo}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching sale by code:', error);
      throw new Error('Error al obtener la venta por código.');
    }
  }

  /**
   * Obtiene órdenes (ventas tipo pedido)
   */
  async getAllOrders(skip: number = 0, limit: number = 100): Promise<SaleResponse[]> {
    try {
      const response = await apiClient.get<SaleResponse[]>(`${this.baseURL}/orders?skip=${skip}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw new Error('Error al obtener las órdenes.');
    }
  }
}

export const salesService = new SalesService();
export default salesService;
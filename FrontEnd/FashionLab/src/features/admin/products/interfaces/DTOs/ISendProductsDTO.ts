// Shared
export interface ISendProductsDTO {
  codigo_productos?: string;
  nombre: string;
  precio_unitario: string;
  stock: string;
  margen_detail: string;
  margen_mayorista: string;
  tipo_venta?: string; // 'detalle' | 'mayorista'
  estado: string;
  codigo_marca: string;
  codigo_categoria: string;
  referencia: string;
  total: number;
}

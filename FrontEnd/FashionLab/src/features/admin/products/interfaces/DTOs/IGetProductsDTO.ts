export interface IGetProductsDTO {
  codigo_productos: number;
  nombre: string;
  precio_unitario: number;
  stock: number;
  margen_detail: number;
  margen_mayorista: number;
  tipo_venta?: string;
  estado: string;
  codigo_marca: number;
  codigo_categoria: number;
  referencia: string;
  total: number;



}

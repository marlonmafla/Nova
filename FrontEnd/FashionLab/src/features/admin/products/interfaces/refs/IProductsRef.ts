export interface IProductsRef {
  codigo_productos: React.RefObject<HTMLInputElement | null>;
  nombre: React.RefObject<HTMLInputElement | null>;
  precio_unitario: React.RefObject<HTMLInputElement | null>;
  stock: React.RefObject<HTMLInputElement | null>;
  margen_detail: React.RefObject<HTMLInputElement | null>;
  margen_mayorista: React.RefObject<HTMLInputElement | null>;
  estado: React.RefObject<HTMLInputElement | null>;
  tipo_venta: React.RefObject<HTMLSelectElement | null>;
  codigo_marca: React.RefObject<HTMLInputElement | null>;
  codigo_categoria: React.RefObject<HTMLInputElement | null>;
  referencia: React.RefObject<HTMLInputElement | null>;
  total: React.RefObject<HTMLInputElement | null>;

}

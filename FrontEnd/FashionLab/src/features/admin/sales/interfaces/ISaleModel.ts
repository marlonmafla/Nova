export interface ISaleModel {
  id: string;
  numero_venta: string;
  fecha_venta: string;
  cliente_nombre: string;
  cliente_email: string;
  cliente_telefono?: string;
  productos: ISaleProduct[];
  subtotal: number;
  impuestos: number;
  descuento: number;
  total: number;
  estado: 'pendiente' | 'completada' | 'cancelada' | 'reembolsada';
  metodo_pago: 'efectivo' | 'tarjeta' | 'transferencia' | 'paypal';
  vendedor_id?: string;
  vendedor_nombre?: string;
  notas?: string;
  fecha_creacion: string;
  fecha_actualizacion: string;
}

export interface ISaleProduct {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
  subtotal: number;
  imagen?: string;
  categoria?: string;
  marca?: string;
  color?: string;
  talla?: string;
}

export interface ISaleFormData {
  cliente_nombre: string;
  cliente_email: string;
  cliente_telefono: string;
  productos: ISaleProduct[];
  descuento: number;
  metodo_pago: 'efectivo' | 'tarjeta' | 'transferencia' | 'paypal';
  notas: string;
}

export interface ISaleFilters {
  estado?: 'pendiente' | 'completada' | 'cancelada' | 'reembolsada' | '';
  metodo_pago?: 'efectivo' | 'tarjeta' | 'transferencia' | 'paypal' | '';
  fecha_inicio?: string;
  fecha_fin?: string;
  vendedor?: string;
  cliente?: string;
  monto_min?: number;
  monto_max?: number;
}

export interface ISaleStats {
  total_ventas: number;
  ventas_hoy: number;
  ventas_mes: number;
  ingresos_total: number;
  ingresos_hoy: number;
  ingresos_mes: number;
  ticket_promedio: number;
  productos_vendidos: number;
  clientes_unicos: number;
  tasa_conversion: number;
}

export interface ISaleReport {
  periodo: string;
  ventas_por_dia: { fecha: string; cantidad: number; monto: number }[];
  productos_mas_vendidos: { producto: string; cantidad: number; ingresos: number }[];
  metodos_pago: { metodo: string; cantidad: number; porcentaje: number }[];
  vendedores_top: { vendedor: string; ventas: number; ingresos: number }[];
}
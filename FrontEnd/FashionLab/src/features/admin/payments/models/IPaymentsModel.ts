// Payments
import { enumPaymentsState } from '@/features/admin/payments/interfaces/DTOs/enumPaymentsState';

export interface IPaymentsModel {
  codigo_abono: number;
  codigo_venta: number;
  fecha_abono: Date;
  monto: number;
  estado: enumPaymentsState;
  cliente: string;
  total: number;
}

// Payments
import { enumPaymentsState } from '@/features/admin/payments/interfaces/DTOs/enumPaymentsState';

export interface IGetPaymentsDTO {
  codigo_abono: number;
  cliente: string;
  fecha_abono: Date;
  monto: number;
  estado: enumPaymentsState;
}

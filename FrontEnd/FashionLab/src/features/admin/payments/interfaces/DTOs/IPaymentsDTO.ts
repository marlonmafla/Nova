// Payments
import { enumPaymentsState } from '@/features/admin/payments/interfaces/DTOs/enumPaymentsState';
// Clients
import { IClientsModel } from '@/features/admin/clients/interfaces/IClientsModel';

export interface IPaymentsDTO {
  codigo_venta: number;
  cliente?: IClientsModel;
  fecha_abono?: Date;
  monto: number;
  comprobante_pago?: string;
  estado?: enumPaymentsState;
}

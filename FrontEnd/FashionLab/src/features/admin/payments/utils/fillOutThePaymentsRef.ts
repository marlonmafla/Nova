// Payments
import { IPaymentsModel } from '@/features/admin/payments/models/IPaymentsModel';
import { IPaymentsRef } from '@/features/admin/payments/interfaces/refs/IPaymentsRef';
// Shared
import { formatDate } from '@/shared/hooks/formatDate';

// Metodo para llenar las referencias de providerRef con los datos del abono
export const fillOutThePaymentsRef = (payment: IPaymentsModel, paymentsRef: IPaymentsRef) => {
  paymentsRef.codigo_abono.current &&
    (paymentsRef.codigo_abono.current.value = String(payment.codigo_abono) ?? null);
  paymentsRef.codigo_venta.current &&
    (paymentsRef.codigo_venta.current.value = String(payment.codigo_venta) ?? null);
  paymentsRef.fecha_abono.current &&
    (paymentsRef.fecha_abono.current.value = String(formatDate(payment.fecha_abono)) ?? null);
  paymentsRef.monto.current && (paymentsRef.monto.current.value = String(payment.monto) ?? null);
  //   paymentsRef.comprobante_pago.current &&
  //     (paymentsRef.comprobante_pago.current.value = String(payment.comprobante_pago) ?? null);
  paymentsRef.estado.current && (paymentsRef.estado.current.value = payment.estado ?? null);
};

// Payments
import { IPaymentsRef } from '@/features/admin/payments/interfaces/refs/IPaymentsRef';
import { ISendPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/ISendPaymentsDTO';

// Metodo para obtener los valores de las referencias
export const getValuesFromPaymentsRef = (paymentsRef: IPaymentsRef) => {
  const codigo_venta = Number(paymentsRef.codigo_venta.current?.value.trim()) || 0;
  const monto = Number(paymentsRef.monto.current?.value.trim()) || 0;
  // const comprobante_pago = paymentsRef.comprobante_pago.current?.value.trim() || '';

  const paymentsData: ISendPaymentsDTO = {
    codigo_venta,
    monto,
    // comprobante_pago,
  };

  return paymentsData;
};

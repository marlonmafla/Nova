// Payments
import { usePaymentsRef } from '@/features/admin/payments/hooks/usePaymentsRef';

// Metodo para vaciar las referencias de providerRef con los datos del abono
export const useEmptyThePaymentsRef = () => {
  const paymentsRef = usePaymentsRef();

  return () => {
    paymentsRef.codigo_abono.current && (paymentsRef.codigo_abono.current.value = '');
    paymentsRef.codigo_venta.current && (paymentsRef.codigo_venta.current.value = '');
    paymentsRef.fecha_abono.current && (paymentsRef.fecha_abono.current.value = '');
    paymentsRef.monto.current && (paymentsRef.monto.current.value = '');
    paymentsRef.comprobante_pago.current && (paymentsRef.comprobante_pago.current.value = '');
    paymentsRef.estado.current && (paymentsRef.estado.current.value = '');
  };
};

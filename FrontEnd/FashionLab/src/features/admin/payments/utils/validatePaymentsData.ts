// Payments
import { IPaymentsRef } from '@/features/admin/payments/interfaces/refs/IPaymentsRef';
// Shared
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

// Metodo para validar las referencias de los abonos
export const validatePaymentsData = (paymentsRef: IPaymentsRef) => {
  // Validaciones para saber si los campos estan llenos
  if (!requiredValidate(paymentsRef.codigo_venta.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El codigo de la cartera es obligatorio', () => '');
  if (!requiredValidate(paymentsRef.monto.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El monto a abonar es obligatorio', () => '');
  if (!requiredValidate(paymentsRef.comprobante_pago.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El monto a abonar es obligatorio', () => '');

  // Validaciones para el numero
  if (!numberValidate(paymentsRef.monto.current?.value.trim()))
    return errorAlert('Ha ocurrido un error', 'El monto a abonar es invalido', () => '');

  return true;
};

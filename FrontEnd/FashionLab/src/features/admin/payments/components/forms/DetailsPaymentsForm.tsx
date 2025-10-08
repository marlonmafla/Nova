// React
import { useEffect } from 'react';
// Payments
import { IDetailsPaymentsForm } from '@/features/admin/payments/interfaces/forms/IDetailsPaymentsForm';
import { paymentsStore } from '@/features/admin/payments/context/paymentsStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import AddButton from '@/shared/components/buttons/AddButton';
import { formatDateTime } from '@/shared/hooks/formatDateTime';

const DetailsPaymentsForm: React.FC<IDetailsPaymentsForm> = ({
  paymentsCode,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== CONTEXT ========== //
  // Atributos
  const payment = paymentsStore(state => state.payment);
  // Metodos
  const getPaymentById = paymentsStore(state => state.getPaymentById);

  // ========== USESTATE ========== //
  // Efecto para obtener el proveedor por ID
  useEffect(() => {
    if (showDetailsModal) {
      getPaymentById(paymentsCode);
    }
  }, [showDetailsModal, paymentsCode, getPaymentById]);

  // Renderizado del formulario de abonos
  return (
    <>
      {payment && (
        <BaseForm
          title={'Detalle del abono'}
          showModal={showDetailsModal}
          actionOnClose={actionOnClose}
        >
          <InputContainer>
            <GeneralLabel text="Código" />
            <SearchBar
              placeholder="Codigo de abono"
              type="number"
              value={String(payment.codigo_abono)}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Cartera" />
            <SearchBar
              placeholder="Codigo de la cartera"
              type="number"
              value={String(payment.codigo_venta)}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Fecha" />
            <SearchBar
              placeholder="Fecha de abono"
              type="text"
              value={String(formatDateTime(payment.fecha_abono))}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Monto" />
            <SearchBar
              placeholder="Digite el monto"
              type="number"
              value={String(payment.monto)}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Estado" />
            <SearchBar
              placeholder="Estado"
              type="text"
              value={String(payment.estado)}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <AddButton
              text="Ver comprobante de pago"
              icon="solar:hand-money-linear"
              action={() => console.log('Comprobante de pago')}
            />
          </InputContainer>
        </BaseForm>
      )}
    </>
  );
};

export default DetailsPaymentsForm;

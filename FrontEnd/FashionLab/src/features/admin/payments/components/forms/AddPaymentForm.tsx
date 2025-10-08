// React
import { useEffect, useState } from 'react';
// Payments
import { IAddPaymentForm } from '@/features/admin/payments/interfaces/forms/IAddPaymentForm';
import { paymentsStore } from '@/features/admin/payments/context/paymentsStore';
import { usePaymentsRef } from '@/features/admin/payments/hooks/usePaymentsRef';
import { validatePaymentsData } from '@/features/admin/payments/utils/validatePaymentsData';
import { getValuesFromPaymentsRef } from '@/features/admin/payments/utils/getValuesFromPaymentsRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';
import FileInput from '@/shared/components/inputs/FileInput';
import { cloudinaryStore } from '@/shared/context/cloudinaryStore';

const AddPaymentForm: React.FC<IAddPaymentForm> = ({ showAddModal, actionOnClose }) => {
  // ========== USESTATE ========== //
  const [fileName, setFileName] = useState<string | null>(null);
  const [localPreviewImage, setLocalPreviewImage] = useState<string | null>(null);
  const [showPreviewImage, setShowPreviewImage] = useState<boolean>(false);

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los proveedores
  const paymentsRef = usePaymentsRef();

  // ========== CONTEXT ========== //
  // Atributos
  const errorMessagePayments = paymentsStore(state => state.errorMessagePayments);

  // Metodos
  const addPayment = paymentsStore(state => state.addPayment);
  const clearError = paymentsStore(state => state.clearError);

  // ========== CLOUDINARY CONTEXT ========== //
  // Atributos
  // const cloudinaryUploadingImage = cloudinaryStore(state => state.cloudinaryUploadingImage);
  const cloudinaryUploadImageError = cloudinaryStore(state => state.cloudinaryUploadImageError);

  // Metodos
  const cloudinaryUploadImage = cloudinaryStore(state => state.cloudinaryUploadImage);
  const cloudinaryClearError = cloudinaryStore(state => state.cloudinaryClearError);

  // ========== USEEFFECT ========== //
  // Efecto para escuchar si hay un error en las imagenes
  useEffect(() => {
    if (cloudinaryUploadImageError) {
      errorAlert('Error en la subida de imagen', cloudinaryUploadImageError, () => clearError());
    }
  }, [cloudinaryUploadImageError, clearError]);

  // Efecto para escuchar si hay un error en los proveedores
  useEffect(() => {
    if (errorMessagePayments) {
      errorAlert('Error agregando el abono', errorMessagePayments, () => clearError());
    }
  }, [errorMessagePayments, clearError]);

  // ========== HANDLERS ========== //
  // Metodo para agregar el proveedor
  const handleAddPayment = async () => {
    if (paymentsRef.codigo_venta.current) {
      paymentsRef.codigo_venta.current.value = '5';
    }
    if (!validatePaymentsData(paymentsRef)) return;

    let finalComprobantePagoUrl: string | null = null;
    const fileToUpload = paymentsRef.comprobante_pago.current?.files?.[0];

    if (fileToUpload) {
      finalComprobantePagoUrl = await cloudinaryUploadImage(fileToUpload, 'payments');

      if (!finalComprobantePagoUrl) {
        return;
      }
    } else {
      finalComprobantePagoUrl = null;
    }

    const paymentDTO = getValuesFromPaymentsRef(paymentsRef);
    await addPayment(paymentDTO);

    setFileName(null);
    setLocalPreviewImage(null);

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado el proveedor correctamente',
      actionOnClose
    );
  };

  // Metodo para obtener cargar el nombre del archivo y mostrar la imagen agregada
  const handleFileNameChange = () => {
    const file = paymentsRef.comprobante_pago.current?.files?.[0] || null;

    if (localPreviewImage) {
      URL.revokeObjectURL(localPreviewImage);
      setLocalPreviewImage(null);
    }

    if (file) {
      setFileName(file.name);
      setLocalPreviewImage(URL.createObjectURL(file));
      setShowPreviewImage(true);
    } else {
      setFileName(null);
      setLocalPreviewImage(null);
    }
  };

  return (
    <BaseForm
      title="Agregar abono"
      showModal={showAddModal}
      icon="gravity-ui:circle-check"
      btnText="Agregar"
      action={handleAddPayment}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="Cliente" required={false} />
        <SearchBar placeholder="Cliente" type="text" disabled={true} required={false} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Cartera" required={false} />
        <SearchBar
          placeholder="Digite el codigo de la cartera"
          type="number"
          ref={paymentsRef.codigo_venta}
          disabled={true}
          required={false}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Saldo total" required={false} />
        <SearchBar placeholder="Saldo total" type="number" disabled={true} required={false} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Abonado" required={false} />
        <SearchBar placeholder="Abonado" type="number" disabled={true} required={false} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Monto a abonar" required={true} />
        <SearchBar
          placeholder="Digite el monto a abonar"
          type="number"
          ref={paymentsRef.monto}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Método de pago" required={true} />
        <SearchBar placeholder="Digite el metodo de pago" type="string" required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Comprobante de pago" required={true} />
        <FileInput
          placeholder="Comprobante de pago"
          accept="image/*"
          ref={paymentsRef.comprobante_pago}
          action={handleFileNameChange}
          value={fileName ? fileName : ''}
          required={true}
        />
      </InputContainer>

      {fileName && localPreviewImage && showPreviewImage && (
        <BaseForm
          title="Comprobante de pago"
          showModal={showPreviewImage}
          action={() => setShowPreviewImage(false)}
          actionOnClose={() => setShowPreviewImage(false)}
        >
          <img
            src={localPreviewImage}
            alt="Previsualización del comprobante"
            className="max-w-full h-auto rounded-md shadow-sm border border-gray-200"
          />
        </BaseForm>
      )}
    </BaseForm>
  );
};

export default AddPaymentForm;

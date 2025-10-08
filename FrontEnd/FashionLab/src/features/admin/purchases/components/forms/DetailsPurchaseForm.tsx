// React
import { useEffect } from 'react';
// Purchases
import { IDetailsPurchaseForm } from '@/features/admin/purchases/interfaces/forms/IDetailsPurchaseForm';
import { purchasesStore } from '@/features/admin/purchases/context/purchasesStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import { formatDateTime } from '@/shared/hooks/formatDateTime';

const DetailsPurchaseForm: React.FC<IDetailsPurchaseForm> = ({
  purchaseCode,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== CONTEXT ========== //
  // Atributos
  const purchase = purchasesStore(state => state.purchase);
  // Metodos
  const getPurchaseByCode = purchasesStore(state => state.getPurchaseByCode);

  // ========== CONTEXT ========== //
  // Efecto para obtener la compra por el codigo
  useEffect(() => {
    if (showDetailsModal) {
      getPurchaseByCode(purchaseCode);
    }
  }, [showDetailsModal, purchaseCode, getPurchaseByCode]);

  // Renderizado del formulario de compras
  return (
    <>
      {purchase && (
        <BaseForm
          title="Detalle de la compra"
          showModal={showDetailsModal}
          actionOnClose={actionOnClose}
        >
          <InputContainer>
            <GeneralLabel text="Código" />
            <SearchBar
              placeholder="Codigo de compra"
              type="number"
              value={String(purchase.codigo_compra)}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Proveedor" />
            <SearchBar
              placeholder="Proveedor"
              type="text"
              value={purchase.proveedor}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Fecha de compra" />
            <SearchBar
              placeholder="Fecha de compra"
              value={String(formatDateTime(purchase.fecha_compra))}
              type="text"
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Fecha de registro" />
            <SearchBar
              placeholder="Fecha de registro"
              value={String(formatDateTime(purchase.fecha_registro))}
              type="text"
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Total" />
            <SearchBar
              placeholder="Fecha de registro"
              value={String(purchase.total)}
              type="text"
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Estado" />
            <SearchBar
              placeholder="Fecha de registro"
              value={String(purchase.estado)}
              type="text"
              disabled={true}
            />
          </InputContainer>

          {/* <CardCarousel>
        {purchasesProductsList.map(element => (
          <Card key={element.codigo_producto} product={element} mode="summary" />
          ))}
          </CardCarousel> */}
        </BaseForm>
      )}
    </>
  );
};

export default DetailsPurchaseForm;

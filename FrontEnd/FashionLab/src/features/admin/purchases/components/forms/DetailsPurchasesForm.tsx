// React
import { useState } from 'react';
// Purchases
import { IDetailsPurchasesForm } from '@/features/admin/purchases/interfaces/forms/IDetailsPurchasesForm';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '@/shared/components/cards/card';

const DetailsPurchasesForm: React.FC<IDetailsPurchasesForm> = ({
  purchasesRef,
  purchasesProductsList,
  showDetailsModal,
  actionOnClose,
}) => {
  // Renderizado del formulario de compras
  return (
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
          ref={purchasesRef.codigo_compra}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Proveedor" />
        <SearchBar
          placeholder="Proveedor"
          type="text"
          ref={purchasesRef.id_proveedor_details}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Fecha de compra" />
        <SearchBar
          placeholder="Fecha de compra"
          ref={purchasesRef.fecha_compra}
          type="text"
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Fecha de registro" />
        <SearchBar
          placeholder="Fecha de registro"
          ref={purchasesRef.fecha_registro}
          type="text"
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Total" />
        <SearchBar
          placeholder="Fecha de registro"
          ref={purchasesRef.total}
          type="text"
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Estado" />
        <SearchBar
          placeholder="Fecha de registro"
          ref={purchasesRef.estado}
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
  );
};

export default DetailsPurchasesForm;

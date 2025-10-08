// React
import React from 'react';
// Clients
import { IDetailsClientForm } from '@/features/admin/clients/interfaces/forms/IDetailsClientForm';

// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';

const DetailsClientForm: React.FC<IDetailsClientForm> = ({
  clientsRef,
  showDetailsModal,
  actionOnClose,
}) => {
  // Renderizado del formulario de usuarios
  return (
    <BaseForm title={'Detalles Cliente'} showModal={showDetailsModal} actionOnClose={actionOnClose}>
      <InputContainer>
        <GeneralLabel text="Tipo de documento" />
        <SearchBar
          placeholder="Tipo Documento"
          type="string"
          ref={clientsRef.tipo_documento}
          disabled={true}
        />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Documento" />
        <SearchBar placeholder="Documento" type="text" ref={clientsRef.documento} disabled={true} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Nombre" />
        <SearchBar placeholder="Nombre" type="string" ref={clientsRef.nombre} disabled={true} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Apellido" />
        <SearchBar placeholder="Apellido" type="string" ref={clientsRef.apellido} disabled={true} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Telefono" />
        <SearchBar placeholder="Telefono" type="string" ref={clientsRef.telefono} disabled={true} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Correo" />
        <SearchBar placeholder="Correo" type="string" ref={clientsRef.correo} disabled={true} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Saldo" />
        <SearchBar placeholder="Saldo" type="string" ref={clientsRef.saldo} disabled={true} />
      </InputContainer>
    </BaseForm>
  );
};

export default DetailsClientForm;

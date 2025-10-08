// React
import React from 'react';
// Clients
import { IModifyClientForm } from '@/features/admin/clients//interfaces/forms/IModifyClientForm';

// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';

const ModifyClientForm: React.FC<IModifyClientForm> = ({
  clientsRef,
  showModifyModal,
  action,
  actionOnClose,
}) => {
  // Renderizado del formulario de usuarios
  return (
    <BaseForm
      title="Modificar cliente"
      showModal={showModifyModal}
      icon="gravity-ui:circle-check"
      action={action}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="Tipo de documento" required={true} />
        <SelectInput
          id="Select_tipo_documento"
          ref={clientsRef.tipo_documento}
          options={[
            { id: 'CC', displayName: 'CC' },
            { id: 'TI', displayName: 'TI' },
            { id: 'CE', displayName: 'CE' },
            { id: 'RC', displayName: 'RC' },
            { id: 'PAS', displayName: 'PAS' },
            { id: 'PRC', displayName: 'PRC' },
          ]}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Documento" />
        <SearchBar placeholder="Documento" type="text" ref={clientsRef.documento} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Nombre" />
        <SearchBar placeholder="Nonbre" type="text" ref={clientsRef.nombre} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Apellido" />
        <SearchBar placeholder="Apellido" type="text" ref={clientsRef.apellido} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Telefono" />
        <SearchBar placeholder="Telefono" type="text" ref={clientsRef.telefono} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Correo" />
        <SearchBar placeholder="Correo" type="text" ref={clientsRef.correo} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Saldo" />
        <SearchBar placeholder="Saldo" type="text" ref={clientsRef.saldo} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Avatar" />
        <SearchBar placeholder="Avatar" type="text" ref={clientsRef.avatar} required={true} />
      </InputContainer>
    </BaseForm>
  );
};

export default ModifyClientForm;

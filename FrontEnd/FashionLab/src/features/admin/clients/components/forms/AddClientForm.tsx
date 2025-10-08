// Clients
import { IAddClientForm } from '@/features/admin/clients/interfaces/forms/IAddClientForm';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';

const AddClientForm: React.FC<IAddClientForm> = ({
  clientsRef,
  showAddModal,
  action,
  actionOnClose,
}) => {
  return (
    <BaseForm
      title="Agregar cliente"
      showModal={showAddModal}
      icon="gravity-ui:circle-check"
      btnText="Agregar"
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
        <GeneralLabel text="Documento" required={true} />
        <SearchBar placeholder="Documento" type="string" ref={clientsRef.documento} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Nombre" required={true} />
        <SearchBar placeholder="Nombre" type="string" ref={clientsRef.nombre} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Apellido" required={true} />
        <SearchBar placeholder="Apellido" type="string" ref={clientsRef.apellido} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Telefono" required={true} />
        <SearchBar placeholder="Telefono" type="string" ref={clientsRef.telefono} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Correo" required={true} />
        <SearchBar placeholder="Correo" type="string" ref={clientsRef.correo} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Avatar" required={true} />
        <SearchBar placeholder="Avatar" type="string" ref={clientsRef.avatar} />
      </InputContainer>
    </BaseForm>
  );
};

export default AddClientForm;

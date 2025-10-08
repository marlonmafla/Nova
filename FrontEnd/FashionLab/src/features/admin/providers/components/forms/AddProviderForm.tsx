// React
import { useEffect, useState } from 'react';
// Providers
import { IAddProviderForm } from '@/features/admin/providers/interfaces/forms/IAddProviderForm';
import { useProvidersRef } from '../../hooks/useProvidersRef';
import { getValuesFromProvidersRef } from '@/features/admin/providers/utils/getValuesFromProvidersRef';
import { validateProvidersData } from '@/features/admin/providers/utils/validateProvidersData';
import { providersStore } from '@/features/admin/providers/context/providersStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { addAlert } from '@/shared/sweet/AddAlert';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const AddProviderForm: React.FC<IAddProviderForm> = ({ showAddModal, actionOnClose }) => {
  // ========== USESTATE ========== //
  // Estado para controlar si la persona es natural o juridica
  const [isNaturalPerson, setIsNaturalPerson] = useState<Boolean>(false);

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los proveedores
  const providersRef = useProvidersRef();

  // ========== CONTEXT ========== //
  // Atributos
  const errorMessageProviders = providersStore(state => state.errorMessageProviders);
  // Metodos
  const addProvider = providersStore(state => state.addProvider);

  // ========== USEEFFECT ========== //
  // Efecto para cambiar el tipo de documento si es persona natural o juridica
  useEffect(() => {
    if (!isNaturalPerson && providersRef.tipo_documento.current) {
      providersRef.tipo_documento.current.value = 'NIT';
    } else if (isNaturalPerson && providersRef.tipo_documento.current) {
      providersRef.tipo_documento.current.value = '';
    }
  }, [isNaturalPerson]);

  // ========== HANDLERS ========== //
  // Metodo para agregar el proveedor
  const handleAddProvider = async () => {
    if (!validateProvidersData(providersRef)) return;

    const providerDTO = getValuesFromProvidersRef(providersRef);
    await addProvider(providerDTO);

    errorMessageProviders &&
      errorAlert('Error agregando el proveedor', errorMessageProviders, () => '');

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado el proveedor correctamente',
      actionOnClose
    );
  };

  return (
    <BaseForm
      title="Agregar proveedor"
      showModal={showAddModal}
      icon="gravity-ui:circle-check"
      btnText="Agregar"
      action={handleAddProvider}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="Tipo de persona" required={true} />
        <SelectInput
          id="Select_tipo_persona"
          ref={providersRef.tipo_persona}
          options={[
            { id: 'Natural', displayName: 'Natural' },
            { id: 'Juridica', displayName: 'Juridica' },
          ]}
          action={() => {
            providersRef.tipo_persona.current?.value == 'Natural'
              ? setIsNaturalPerson(true)
              : setIsNaturalPerson(false);
          }}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Tipo de documento" required={true} />
        <SelectInput
          id="Select_tipo_documento"
          ref={providersRef.tipo_documento}
          options={[
            { id: 'NIT', displayName: 'NIT' },
            { id: 'CC', displayName: 'CC' },
            { id: 'CE', displayName: 'CE' },
            { id: 'RC', displayName: 'RC' },
            { id: 'PAS', displayName: 'PAS' },
            { id: 'PRC', displayName: 'PRC' },
          ]}
          disabled={isNaturalPerson ? false : true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text={isNaturalPerson ? 'Documento' : 'NIT'} required={true} />
        <SearchBar
          placeholder="EJ: 123456789"
          type="number"
          ref={providersRef.documento}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text={isNaturalPerson ? 'Nombre completo' : 'Razón social'} required={true} />
        <SearchBar
          placeholder="EJ: Supreme Logistics SAS"
          type="text"
          ref={providersRef.razon_social}
          required={true}
        />
      </InputContainer>

      {isNaturalPerson == false && (
        <InputContainer>
          <GeneralLabel text="Contacto" />
          <SearchBar placeholder="Contacto" type="text" ref={providersRef.contacto} />
        </InputContainer>
      )}

      <InputContainer>
        <GeneralLabel text="Correo" required={true} />
        <SearchBar
          placeholder="EJ: ejemplo@gmail.com"
          type="email"
          ref={providersRef.correo}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Teléfono" required={true} />
        <SearchBar
          placeholder="EJ: 3137777777"
          type="number"
          ref={providersRef.telefono}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="País" required={true} />
        <SearchBar placeholder="EJ: Colombia" type="text" ref={providersRef.pais} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Departamento" required={true} />
        <SearchBar
          placeholder="Departamento"
          type="text"
          ref={providersRef.departamento}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Ciudad" required={true} />
        <SearchBar placeholder="Ciudad" type="text" ref={providersRef.ciudad} required={true} />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Dirección" required={true} />
        <SearchBar
          placeholder="Dirección"
          type="text"
          ref={providersRef.direccion}
          required={true}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default AddProviderForm;

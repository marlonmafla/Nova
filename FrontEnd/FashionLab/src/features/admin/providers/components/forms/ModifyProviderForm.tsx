// React
import { useEffect, useState } from 'react';
// Providers
import { IModifyProviderForm } from '@/features/admin/providers/interfaces/forms/IModifyProviderForm';
import { providersStore } from '@/features/admin/providers/context/providersStore';
import { useProvidersRef } from '@/features/admin/providers/hooks/useProvidersRef';
import { fillOutTheProvidersRef } from '@/features/admin/providers/utils/fillOutTheProvidersRef';
import { validateProvidersData } from '@/features/admin/providers/utils/validateProvidersData';
import { getValuesFromProvidersRef } from '@/features/admin/providers/utils/getValuesFromProvidersRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ModifyProviderForm: React.FC<IModifyProviderForm> = ({
  providerId,
  showModifyModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para saber si es una persona natural o juridica
  const [isNaturalPerson, setIsNaturalPerson] = useState<Boolean>(false);

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los proveedores
  const providersRef = useProvidersRef();

  // ========== CONTEXT ========== //
  // Atributos
  const provider = providersStore(state => state.provider);
  const errorMessageProviders = providersStore(state => state.errorMessageProviders);
  // Metodos
  const getProviderById = providersStore(state => state.getProviderById);
  const modifyProvider = providersStore(state => state.modifyProvider);

  // ========== USEEFFECT ========== //
  // Efecto para obtener el proveedor
  useEffect(() => {
    if (showModifyModal) {
      getProviderById(providerId);
    }
  }, [showModifyModal]);

  // Efecto para cambiar el tipo de documento si es persona natural o juridica
  useEffect(() => {
    if (isNaturalPerson && providersRef.tipo_documento.current)
      providersRef.tipo_documento.current.value = 'NIT';
  }, [isNaturalPerson]);

  // Efecto para llenar los campos del formulario al modificar un proveedor
  useEffect(() => {
    if (provider) {
      fillOutTheProvidersRef(provider, providersRef);
      setIsNaturalPerson(provider.tipo_persona == 'Natural' ? true : false);
    }
  }, [provider]);

  // ========== HANDLERS ========== //
  // Metodo para modificar el proveedor
  const handleModifyProvider = async () => {
    if (!validateProvidersData(providersRef)) return;

    const providerDTO = getValuesFromProvidersRef(providersRef);
    await modifyProvider(providerId, providerDTO);

    errorMessageProviders &&
      errorAlert('Error agregando el proveedor', errorMessageProviders, () => '');

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado el proveedor correctamente',
      actionOnClose
    );
  };

  // Renderizado del formulario de proveedores
  return (
    <>
      {provider && (
        <BaseForm
          title="Modificar proveedor"
          showModal={showModifyModal}
          icon="gravity-ui:circle-check"
          btnText="Modificar"
          action={handleModifyProvider}
          actionOnClose={actionOnClose}
        >
          <SearchBar ref={providersRef.id_proveedor} type="text" hidden={true} />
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
            <GeneralLabel text={isNaturalPerson == true ? 'Documento' : 'NIT'} required={true} />
            <SearchBar
              placeholder="EJ: 123456789"
              type="number"
              ref={providersRef.documento}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel
              text={isNaturalPerson == true ? 'Nombre completo' : 'Razón social'}
              required={true}
            />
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
              placeholder="Correo"
              type="email"
              ref={providersRef.correo}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Teléfono" required={true} />
            <SearchBar
              placeholder="Telefono"
              type="number"
              ref={providersRef.telefono}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="País" required={true} />
            <SearchBar placeholder="País" type="text" ref={providersRef.pais} required={true} />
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
      )}
    </>
  );
};

export default ModifyProviderForm;

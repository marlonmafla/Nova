// React
import { useEffect, useState } from 'react';
// Brands
import { IModifyBrandsForm } from '@/features/admin/brands/interfaces/forms/IModifyBrandsForm';
import { brandsStore } from '@/features/admin/brands/context/BrandsStore';
import { useBrandsRef } from '@/features/admin/brands/hooks/useBrandsRef';
import { fillOutTheBrandsRef } from '@/features/admin/brands/utils/fillOutTheBrandsRef';
import { validateBrandsData } from '@/features/admin/brands/utils/validateBrandsData';
import { getValuesFromBrandsRef } from '@/features/admin/brands/utils/getValuesFromBrandsRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ModifyBrandForm: React.FC<IModifyBrandsForm> = ({
  codigo_marcas,
  showModifyModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para saber si es una persona natural o juridica

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de las marcas
  const brandsRef = useBrandsRef();

  // ========== CONTEXT ========== //
  // Atributos
  const brand = brandsStore(state => state.brand);
  const errorMessageBrands = brandsStore(state => state.errorMessageBrands);
  // Metodos
  const getBrandById = brandsStore(state => state.getBrandById);
  const modifyBrand = brandsStore(state => state.modifyBrand);

  // ========== USEEFFECT ========== //
  // Efecto para obtener la marca
  useEffect(() => {
    if (showModifyModal) {
      getBrandById(codigo_marcas);
    }
  }, [showModifyModal]);


  // ========== HANDLERS ========== //
  // Metodo para modificar la marca
  const handleModifyBrand = async () => {
    if (!validateBrandsData(brandsRef)) return;

    const brandDTO = getValuesFromBrandsRef(brandsRef);
    await modifyBrand(codigo_marcas, brandDTO);

    errorMessageBrands &&
      errorAlert('Error agregando la marca', errorMessageBrands, () => '');

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado la marca correctamente',
      actionOnClose
    );
  };

  // Renderizado del formulario de marcas
  return (
    <>
      {brand && (
        <BaseForm
          title="✏️ Modificar Marca"
          showModal={showModifyModal}
          icon="material-symbols:edit-outline"
          btnText="💾 Guardar Cambios"
          action={handleModifyBrand}
          actionOnClose={actionOnClose}
        >

          <InputContainer>
            <GeneralLabel text="📋 Código de Marca" required={true} />
            <SearchBar
              placeholder="💡 Ej: M001, M002, M003..."
              type="text"
              ref={brandsRef.codigo_marcas}
              required={true}
            />
          </InputContainer>
            
          <InputContainer>
            <GeneralLabel text="🏢 Nombre de la Marca" required={true} />
            <SearchBar
              placeholder="💡 Ej: Nike, Adidas, Puma, Zara"
              type="text"
              ref={brandsRef.nombre}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="📝 Descripción" required={true} />
            <SearchBar
              placeholder="💡 Ej: Marca reconocida mundialmente por su calidad y diseño"
              type="text"
              ref={brandsRef.descripcion}
              required={true}
            />
          </InputContainer>

        </BaseForm>
      )}
    </>
  );
};

export default ModifyBrandForm;

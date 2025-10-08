// React
import { useEffect, useState } from 'react';
// Categories
import { IModifyCategoryForm } from '@/features/admin/category/interfaces/forms/IModifyCategoryForm';
import { categoryStore } from '@/features/admin/category/context/categoryStore';
import { useCategoryRef } from '@/features/admin/category/hooks/useCategoryRef';
import { fillOutTheCategoryRef } from '@/features/admin/category/utils/fillOutTheCategoryRef';
import { validateCategoryData } from '@/features/admin/category/utils/validateCategoryData';
import { getValuesFromCategoryRef } from '@/features/admin/category/utils/getValuesFromCategoryRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ModifyCategoryForm: React.FC<IModifyCategoryForm> = ({
  categoryId,
  showModifyModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  const [isNaturalPerson, setIsNaturalPerson] = useState<Boolean>(false);

  // ========== HOOKS ========== //
  const categoryRef = useCategoryRef();

  // ========== CONTEXT ========== //
  const category = categoryStore(state => state.category);
  const errorMessageCategory = categoryStore(state => state.errorMessageCategory);
  const getCategoryById = categoryStore(state => state.getCategoryById);
  const modifyCategory = categoryStore(state => state.modifyCategory);

  // ========== USEEFFECT ========== //
  useEffect(() => {
    if (showModifyModal && categoryId) {
      getCategoryById(categoryId);
    }
  }, [showModifyModal, categoryId, getCategoryById]);

  useEffect(() => {
    if (category) {
      fillOutTheCategoryRef(category, categoryRef);
    }
  }, [category]);

  // ========== HANDLERS =========== //
  const handleModifyCategory = async () => {
    if (!validateCategoryData(categoryRef)) return;

    const categoryDTO = getValuesFromCategoryRef(categoryRef);
    await modifyCategory(categoryId, categoryDTO);

    errorMessageCategory &&
      errorAlert('Error agregando la categoria', errorMessageCategory, () => '');

    addAlert(
      '¡Modificada correctamente!',
      'Se ha modificado la categoría correctamente',
      actionOnClose
    );
  };

  // Renderizado del formulario de categorías
  return (
    <>
      <BaseForm
        title="Modificar categoria"
        showModal={showModifyModal}
        icon="gravity-ui:circle-check"
        btnText="Modificar"
        action={handleModifyCategory}
        actionOnClose={actionOnClose}
      >
        <InputContainer>
          <GeneralLabel text="codigo_categoria" required={true} />
          <SearchBar
            placeholder="EJ: 123456789"
            type="text"
            ref={categoryRef.codigo_categoria}
            required={true}
          />
        </InputContainer>

        <InputContainer>
          <GeneralLabel text='Nombre' required={true} />
          <SearchBar
            placeholder='EJ: Ropa, Accesorios, Calzado'
            type='text'
            ref={categoryRef.nombre}
            required={true}
          />
        </InputContainer>

        <InputContainer>
          <GeneralLabel text='Descripción' required={true} />
          <SearchBar
            placeholder='EJ: Categoria para ropa de hombre'
            type='text'
            ref={categoryRef.descripcion}
            required={true}
          />
        </InputContainer>
      </BaseForm>
    </>
  );
};

export default ModifyCategoryForm;
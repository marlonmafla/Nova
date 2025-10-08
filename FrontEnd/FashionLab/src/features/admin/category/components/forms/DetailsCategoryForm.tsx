// React
import { useEffect, useState } from 'react';
// Categories
import { IDetailsCategoryForm } from '@/features/admin/category/interfaces/forms/IDetailsCategoryForm';
import { categoryStore } from '@/features/admin/category/context/categoryStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import GeolocationMap from '@/shared/components/geolocation/GeolocationMap';
import { getDataService } from '@/shared/services/getDataService';
import { IUbication } from '@/shared/interfaces/geolocation/IUbication';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const DetailsCategoryForm: React.FC<IDetailsCategoryForm> = ({
  categoryId,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para guardar la ubicacion de la categoria
  const [, setUbication] = useState<IUbication | null>(null);

  // ========== CONTEXT ========== //
  // Atributos
  const category = categoryStore(state => state.category);
  // Metodos
  const getCategoryById = categoryStore(state => state.getCategoryById);

  // ========== USEEFFECT ========== //
  // Efecto para obtener la categoria por ID
  useEffect(() => {
    if (showDetailsModal) {
      getCategoryById(categoryId);
    }
  }, [showDetailsModal, categoryId, getCategoryById]);

  // Efecto para obtener la ubicacion de la categoria
  useEffect(() => {
    if (!category) {
      setUbication(null);
      return;
    }
    handleGetUbication();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  // ========== HANDLERS ========== //
  // Metodo para obtener la ubicacion del mapa
  const handleGetUbication = async () => {
    // Implementación pendiente
  };

  // Renderizado del formulario de categorias
  return (
    <>
      <BaseForm
        title="Detalles de categoría"
        showModal={showDetailsModal}
        icon="mdi:eye-outline"
        actionOnClose={actionOnClose}
      >
        {!category ? (
          <div className="flex items-center justify-center py-6">
            <span className="animate-pulse text-gray-500">Cargando...</span>
          </div>
        ) : (
          <>
            <InputContainer>
              <GeneralLabel text="codigo_categoria" required={true} />
              <SearchBar
                placeholder="EJ: 123456789"
                type="text"
                value={category.codigo_categoria}
                required={true}
                disabled={true}
              />
            </InputContainer>

            <InputContainer>
              <GeneralLabel text='Nombre' required={true} />
              <SearchBar
                placeholder='EJ: Ropa, Accesorios, Calzado'
                type='text'
                value={category.nombre}
                required={true}
                disabled={true}
              />
            </InputContainer>

            <InputContainer>
              <GeneralLabel text='Descripción' required={true} />
              <SearchBar
                placeholder='EJ: Categoria para ropa de hombre'
                type='text'
                value={category.descripcion}
                required={true}
                disabled={true}
              />
            </InputContainer>
          </>
        )}
      </BaseForm>
    </>
  );
};

export default DetailsCategoryForm;

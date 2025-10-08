// React
import { useEffect, useState } from 'react';
// Sizes
import { IDetailsSizesForm } from '@/features/admin/sizes/interfaces/forms/IDetailsSizesForm';
import { sizesStore } from '@/features/admin/sizes/context/SizesStoreNew';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import GeolocationMap from '@/shared/components/geolocation/GeolocationMap';
import AddButton from '@/shared/components/buttons/AddButton';
import { getDataService } from '@/shared/services/getDataService';
import { IUbication } from '@/shared/interfaces/geolocation/IUbication';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const DetailsSizeForm: React.FC<IDetailsSizesForm> = ({
  codigo_tallas,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para guardar la ubicacion del tamaño

  // ========== CONTEXT ========== //
  // Atributos
  const size = sizesStore(state => state.size);
  // Metodos
  const getSizeById = sizesStore(state => state.getSizeById);

  // ========== USESTATE ========== //
  // Efecto para obtener el tamaño por ID
  useEffect(() => {
    if (showDetailsModal) {
      getSizeById(codigo_tallas);
    }
  }, [showDetailsModal, codigo_tallas, getSizeById]);


  // ========== HANDLERS ========== //


  // Renderizado del formulario de tamaños
  return (
    <BaseForm 
      title={'Detalles Talla'}
      showModal={showDetailsModal}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="ID" />
        <SearchBar
          placeholder="ID generado"
          type="text"
          value={size?.id ? String(size.id) : ''}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Nombre" />
        <SearchBar
          placeholder="EJ: M, L, XL"
          type="text"
          value={size?.name || ''}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Descripción" />
        <SearchBar
          placeholder="Sin descripción"
          type="text"
          value={size?.description || ''}
          disabled={true}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default DetailsSizeForm;

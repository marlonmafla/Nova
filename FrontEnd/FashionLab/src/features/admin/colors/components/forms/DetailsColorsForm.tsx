// React
import { useEffect, useState } from 'react';
// Colors
import { IDetailsColorsForm } from '@/features/admin/colors/interfaces/forms/IDetailsColorsForm';
import { colorsStore } from '@/features/admin/colors/context/colorsStore';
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

const DetailsColorForm: React.FC<IDetailsColorsForm> = ({
  codigo_color,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para guardar la ubicacion del color

  // ========== CONTEXT ========== //
  // Atributos
  const color = colorsStore(state => state.color);
  // Metodos
  const getColorById = colorsStore(state => state.getColorById);

  // ========== USESTATE ========== //
  // Efecto para obtener el color por ID
  useEffect(() => {
    if (showDetailsModal) {
      getColorById(codigo_color);
    }
  }, [showDetailsModal, codigo_color, getColorById]);


  // ========== HANDLERS ========== //


  // Renderizado del formulario de colores
  return (
    <BaseForm title={''}>
      <InputContainer>
        <GeneralLabel text="Código color" />
        <SearchBar
          placeholder="EJ: C001"
          type="text"
          value={color?.codigo_color !== undefined && color?.codigo_color !== null ? String(color.codigo_color) : ''}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Nombre" />
        <SearchBar
          placeholder="EJ: Rojo"
          type="text"
          value={color?.nombre || ''}
          disabled={true}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default DetailsColorForm;

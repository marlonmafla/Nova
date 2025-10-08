// React
import { useEffect, useState } from 'react';
// Brands
import { IDetailsBrandsForm } from '@/features/admin/brands/interfaces/forms/IDetailsBrandsForm';
import { brandsStore } from '@/features/admin/brands/context/BrandsStore';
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

const DetailsBrandForm: React.FC<IDetailsBrandsForm> = ({
  codigo_marcas,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para guardar la ubicacion de la marca

  // ========== CONTEXT ========== //
  // Atributos
  const brand = brandsStore(state => state.brand);
  // Metodos
  const getBrandById = brandsStore(state => state.getBrandById);

  // ========== USESTATE ========== //
  // Efecto para obtener la marca por ID
  useEffect(() => {
    if (showDetailsModal) {
      getBrandById(codigo_marcas);
    }
  }, [showDetailsModal,  codigo_marcas, getBrandById]);


  // ========== HANDLERS ========== //


  // Renderizado del formulario de marcas
  return (
    <BaseForm title={''}>
      <InputContainer>
        <GeneralLabel text="Código marca" />
        <SearchBar
          placeholder="EJ: C001"
          type="text"
          value={brand?.codigo_marcas !== undefined && brand?.codigo_marcas !== null ? String(brand.codigo_marcas) : ''}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Nombre" />
        <SearchBar
          placeholder="EJ: Rojo"
          type="text"
          value={brand?.nombre || ''}
          disabled={true}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default DetailsBrandForm;

// React
import React, { useState } from 'react';
// Colors
import { IAddColorsForm } from '@/features/admin/colors/interfaces/forms/IAddColorsForm';
import { colorsStore } from '@/features/admin/colors/context/colorsStore';
import { useColorsRef } from '@/features/admin/colors/hooks/useColorsRef';
import { validateColorsData } from '@/features/admin/colors/utils/validateColorsData';
import { getValuesFromColorsRef } from '@/features/admin/colors/utils/getValuesFromColorsRef';
// Shared
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SearchBar from '@/shared/components/inputs/SearchBar';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';
// UI
import ColorSwatchPicker from '@/features/admin/colors/components/ColorSwatchPicker';

const AddColorFormSimple: React.FC<IAddColorsForm> = ({ showAddModal, actionOnClose }) => {
  const colorsRef = useColorsRef();
  const [selectedHex, setSelectedHex] = useState<string>('#6C5DD3');

  const addColor = colorsStore(state => state.addColor);
  const errorMessageColors = colorsStore(state => state.errorMessageColors);

  const handleAddColor = async () => {
    if (colorsRef.codigo_color.current) colorsRef.codigo_color.current.value = selectedHex;
    if (colorsRef.nombre.current) colorsRef.nombre.current.value = `Color ${selectedHex}`;

    if (!validateColorsData(colorsRef)) return;

    const colorDTO = getValuesFromColorsRef(colorsRef);
    await addColor(colorDTO);

    errorMessageColors && errorAlert('Error agregando el color', errorMessageColors, () => '');

    addAlert('¡Agregado correctamente!', 'Se ha agregado el color correctamente', actionOnClose);
  };

  return (
    <BaseForm
      title="🎨 Nuevo Color"
      showModal={showAddModal}
      icon="material-symbols:palette-outline"
      btnText="➕ Crear Color"
      action={handleAddColor}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="📋 Código de Color (HEX)" required={true} />
        <SearchBar
          placeholder="#000000"
          type="text"
          ref={colorsRef.codigo_color}
          required={true}
          disabled={true}
          value={selectedHex}
        />
      </InputContainer>

      <input type="hidden" ref={colorsRef.nombre} />

      <InputContainer>
        <GeneralLabel text="Selecciona el color" required={true} />
        <ColorSwatchPicker
          value={selectedHex}
          onChange={hex => {
            setSelectedHex(hex);
            if (colorsRef.codigo_color.current) colorsRef.codigo_color.current.value = hex;
            if (colorsRef.nombre.current) colorsRef.nombre.current.value = `Color ${hex}`;
          }}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default AddColorFormSimple;
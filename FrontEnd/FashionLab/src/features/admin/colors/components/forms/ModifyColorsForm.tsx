// React
import { useEffect, useState } from 'react';
// Colors
import { IModifyColorsForm } from '@/features/admin/colors/interfaces/forms/IModifyColorsForm';
import { colorsStore } from '@/features/admin/colors/context/colorsStore';
import { useColorsRef } from '@/features/admin/colors/hooks/useColorsRef';
import { fillOutTheColorsRef } from '@/features/admin/colors/utils/fillOutTheColorsRef';
import { validateColorsData } from '@/features/admin/colors/utils/validateColorsData';
import { getValuesFromColorsRef } from '@/features/admin/colors/utils/getValuesFromColorsRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';
// UI
import ColorSwatchPicker from '@/features/admin/colors/components/ColorSwatchPicker';

const ModifyColorForm: React.FC<IModifyColorsForm> = ({
  codigo_color,
  showModifyModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado local del color seleccionado (hex)
  const [selectedHex, setSelectedHex] = useState<string>('#6C5DD3');

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los colores
  const colorsRef = useColorsRef();

  // ========== CONTEXT ========== //
  // Atributos
  const color = colorsStore(state => state.color);
  const errorMessageColors = colorsStore(state => state.errorMessageColors);
  // Metodos
  const getColorById = colorsStore(state => state.getColorById);
  const modifyColor = colorsStore(state => state.modifyColor);

  // ========== USEEFFECT ========== //
  // Efecto para obtener el color
  useEffect(() => {
    if (showModifyModal) {
      getColorById(codigo_color);
    }
  }, [showModifyModal]);

  // Efecto para llenar referencias cuando llega el color
  useEffect(() => {
    if (color && colorsRef.codigo_color.current && colorsRef.nombre.current) {
      fillOutTheColorsRef(color, colorsRef);

      const initialHex = String(color.codigo_color).startsWith('#')
        ? String(color.codigo_color)
        : '#6C5DD3';
      setSelectedHex(initialHex);

      // Aseguramos nombre dinámico
      colorsRef.nombre.current.value = `Color ${initialHex}`;
      // Código visible
      colorsRef.codigo_color.current.value = initialHex;
    }
  }, [color]);


  // ========== HANDLERS ========== //
  // Metodo para modificar el color
  const handleModifyColor = async () => {
    if (!validateColorsData(colorsRef)) return;

    const colorDTO = getValuesFromColorsRef(colorsRef);
    await modifyColor(codigo_color, colorDTO);

    errorMessageColors &&
      errorAlert('Error agregando el color', errorMessageColors, () => '');

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado el color correctamente',
      actionOnClose
    );
  };

  // Renderizado del formulario de colores
  return (
    <>
      {color && (
        <BaseForm
          title="✏️ Modificar Color"
          showModal={showModifyModal}
          icon="material-symbols:palette-outline"
          btnText="💾 Guardar Cambios"
          action={handleModifyColor}
          actionOnClose={actionOnClose}
        >
          {/* Código visible y no editable */}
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

          {/* Nombre oculto para cumplir validación (se llena automáticamente) */}
          <input type="hidden" ref={colorsRef.nombre} />

          {/* Selector de color dinámico */}
          <InputContainer>
            <GeneralLabel text="🎨 Selecciona el Color" required={true} />
            <div className="flex flex-col gap-3">
              <ColorSwatchPicker
                value={selectedHex}
                onChange={hex => {
                  setSelectedHex(hex);
                  if (colorsRef.codigo_color.current) colorsRef.codigo_color.current.value = hex;
                  if (colorsRef.nombre.current) colorsRef.nombre.current.value = `Color ${hex}`;
                }}
              />
              <p className="text-sm text-[var(--color-300)]">Vista previa y paleta dinámica. El nombre se genera automáticamente.</p>
            </div>
          </InputContainer>

        </BaseForm>
      )}
    </>
  );
};

export default ModifyColorForm;

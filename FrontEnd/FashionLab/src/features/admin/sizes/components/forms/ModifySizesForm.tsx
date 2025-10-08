// React
import { useEffect, useState } from 'react';
// Sizes
import { IModifySizesForm } from '@/features/admin/sizes/interfaces/forms/IModifySizesForm';
import { sizesStore } from '@/features/admin/sizes/context/SizesStoreNew';
import { useSizesRef } from '@/features/admin/sizes/hooks/useSizesRef';
import { fillOutTheSizesRef } from '@/features/admin/sizes/utils/fillOutTheSizesRef';
import { validateSizesData } from '@/features/admin/sizes/utils/validateSizesData';
import { getValuesFromSizesRef } from '@/features/admin/sizes/utils/getValuesFromSizesRef';
// Shared
import BaseForm from '@/shared/components/forms/BaseForm';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

type Mode = 'create' | 'edit';

const ModifySizeForm: React.FC<IModifySizesForm & { mode?: Mode }> = ({
  codigo_tallas,
  showModifyModal,
  actionOnClose,
  mode = 'edit',
}) => {
  // ========== USESTATE ========== //
  // Estado para saber si es una persona natural o juridica

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los tamaños
  const sizesRef = useSizesRef();

  // ========== CONTEXT ========== //
  // Atributos
  const size = sizesStore(state => state.size);
  const errorMessageSizes = sizesStore(state => state.errorMessageSizes);
  // Metodos
  const getSizeById = sizesStore(state => state.getSizeById);
  const modifySize = sizesStore(state => state.modifySize);
  const addSize = sizesStore(state => state.addSize);

  // ========== USEEFFECT ========== //
  // Efecto para obtener el tamaño
  // Generador de código de talla de 7 caracteres (Ej: T123456)
  const generateSizeCode = () => `T${Math.floor(100000 + Math.random() * 900000)}`;

  useEffect(() => {
    if (!showModifyModal) return;

    if (mode === 'edit') {
      getSizeById(codigo_tallas);
    } else {
      // Inicializar refs para creación
      const newCode = generateSizeCode();
      if (sizesRef.codigo_tallas.current) sizesRef.codigo_tallas.current.value = newCode;
      if (sizesRef.nombre.current) sizesRef.nombre.current.value = '';
    }
  }, [showModifyModal, mode]);

  // Llenar referencias cuando cargue el tamaño
  useEffect(() => {
    if (mode === 'edit' && size) fillOutTheSizesRef(size, sizesRef);
  }, [size, mode]);


  // ========== HANDLERS ========== //
  // Metodo para modificar el tamaño
  const handleSubmit = async () => {
    if (!validateSizesData(sizesRef)) return;

    const sizeDTO = getValuesFromSizesRef(sizesRef);

    try {
      if (mode === 'create') {
        await addSize(sizeDTO);
      } else {
        await modifySize(codigo_tallas, sizeDTO);
      }

      if (errorMessageSizes)
        return errorAlert('Error en tallas', errorMessageSizes, () => '');

      addAlert(
        mode === 'create' ? '¡Talla creada!' : '¡Cambios guardados!',
        mode === 'create'
          ? 'Se ha agregado la talla correctamente'
          : 'Se han guardado los cambios correctamente',
        actionOnClose
      );
    } catch (error) {
      errorAlert('Error', 'No se pudo procesar la acción', () => '');
    }
  };

  // Renderizado del formulario de tamaños
  return (
    <>
      {(mode === 'create' || !!size) && (
        <BaseForm
          title={mode === 'create' ? '➕ Crear Talla' : '✏️ Modificar Talla'}
          showModal={showModifyModal}
          icon={mode === 'create' ? 'material-symbols:add' : 'material-symbols:edit-outline'}
          btnText={mode === 'create' ? '✅ Crear Talla' : '💾 Guardar Cambios'}
          action={handleSubmit}
          actionOnClose={actionOnClose}
        >

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                  Código de Talla
                </label>
                <input
                  type="text"
                  ref={sizesRef.codigo_tallas}
                  readOnly
                  disabled
                  placeholder={mode === 'create' ? 'Se genera automáticamente' : 'Ej: T001, T002...'}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 bg-gray-100 dark:bg-purple-900/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                  Selecciona la Talla *
                </label>
                <select
                  ref={sizesRef.nombre as React.RefObject<HTMLSelectElement | null>}
                  onChange={(e) => {
                    if (sizesRef.nombre.current) {
                      sizesRef.nombre.current.value = e.target.value;
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 dark:bg-purple-900/30 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none"
                  defaultValue=""
                >
                  <option value="" disabled>Seleccione...</option>
                  <option value="XS">XS</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                Descripción *
              </label>
              <input
                type="text"
                ref={sizesRef.descripcion}
                placeholder="Ej: Talla mediana perfecta para adultos"
                className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 dark:bg-purple-900/30 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none"
              />
            </div>
          </div>

        </BaseForm>
      )}
    </>
  );
};

export default ModifySizeForm;

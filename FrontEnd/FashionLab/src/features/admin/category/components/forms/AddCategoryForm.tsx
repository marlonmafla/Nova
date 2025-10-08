// React
import { useState } from 'react';
// UI Components
import * as Dialog from '@radix-ui/react-dialog';
import { X, Plus, Tag } from 'lucide-react';
// Category
import { IAddCategoryForm } from '@/features/admin/category/interfaces/forms/IAddCategoryForm';
import { ISendCategoryDTO } from '@/features/admin/category/interfaces/DTOs/ISendCategoryDTO';
import { categoryStore } from '@/features/admin/category/context/categoryStore';
// Shared
import { addAlert } from '@/shared/sweet/AddAlert';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

interface FormData {
  nombre: string;
}

const AddCategoryForm: React.FC<IAddCategoryForm> = ({ showAddModal, actionOnClose }) => {
  // ========== USESTATE ========== //
  const [formData, setFormData] = useState<FormData>({
    nombre: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  // ========== CONTEXT ========== //
  const addCategory = categoryStore(state => state.addCategory);
  const clearError = categoryStore(state => state.clearError);
  const errorMessageCategory = categoryStore(state => state.errorMessageCategory);

  // ========== HANDLERS ========== //
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación: solo nombre
    if (!formData.nombre) {
      errorAlert('Error', 'El nombre de la categoría es obligatorio', () => {});
      return;
    }

    setIsLoading(true);
    
    try {
      // Limpia errores previos (por ejemplo, del contador) antes de enviar
      await clearError();

      const payload: ISendCategoryDTO = {
        nombre: formData.nombre,
        estado: true,
      };

      await addCategory(payload);
      
      if (errorMessageCategory) {
        errorAlert('Error agregando la categoría', errorMessageCategory, () => {});
      } else {
        addAlert(
          '¡Agregada correctamente!',
          'Se ha agregado la categoría correctamente',
          actionOnClose
        );
      }
    } catch (error) {
      errorAlert('Error', 'Error al agregar la categoría', () => {});
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog.Root open={showAddModal} onOpenChange={actionOnClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Tag className="w-6 h-6 text-green-600" />
              </div>
              <Dialog.Title className="text-2xl font-bold text-gray-900">
                Agregar Categoría
              </Dialog.Title>
            </div>
            <Dialog.Close className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </Dialog.Close>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Nombre */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Nombre de la Categoría *
              </label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => handleInputChange('nombre', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="Ej: Ropa, Accesorios, Calzado"
                required
              />
            </div>

            {/* Descripción removida: se solicita solo nombre */}

            {/* Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={actionOnClose}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Agregando...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Agregar Categoría
                  </>
                )}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AddCategoryForm;

// React
import { useState } from 'react';
// UI Components
import * as Dialog from '@radix-ui/react-dialog';
import { X, Plus, Building2 } from 'lucide-react';
// Brands
import { IAddBrandsForm } from '@/features/admin/brands/interfaces/forms/IAddBrandsForm';
import { brandsStore } from '@/features/admin/brands/context/BrandsStore';
// Shared
import { addAlert } from '@/shared/sweet/AddAlert';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

interface FormData {
  nombre: string;
  descripcion: string;
}

const AddBrandForm: React.FC<IAddBrandsForm> = ({ showAddModal, actionOnClose }) => {
  // ========== USESTATE ========== //
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    descripcion: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  // ========== CONTEXT ========== //
  const addBrand = brandsStore(state => state.addBrand);
  const errorMessageBrands = brandsStore(state => state.errorMessageBrands);

  // ========== HANDLERS ========== //
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.nombre || !formData.descripcion) {
      errorAlert('Error', 'Todos los campos son obligatorios', () => {});
      return;
    }

    setIsLoading(true);
    
    try {
      await addBrand(formData);
      
      if (errorMessageBrands) {
        errorAlert('Error agregando la marca', errorMessageBrands, () => {});
      } else {
        addAlert(
          '¡Agregada correctamente!',
          'Se ha agregado la marca correctamente',
          actionOnClose
        );
      }
    } catch (error) {
      errorAlert('Error', 'Error al agregar la marca', () => {});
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
              <div className="p-2 bg-purple-100 rounded-lg">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
              <Dialog.Title className="text-2xl font-bold text-gray-900">
                Agregar Marca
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
                <Building2 className="w-4 h-4" />
                Nombre de la Marca *
              </label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => handleInputChange('nombre', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="Ej: Nike, Adidas, Puma, Zara"
                required
              />
            </div>

            {/* Descripción */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">
                Descripción *
              </label>
              <textarea
                value={formData.descripcion}
                onChange={(e) => handleInputChange('descripcion', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                placeholder="Ej: Marca deportiva reconocida mundialmente"
                rows={4}
                required
              />
            </div>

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
                className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Agregando...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Agregar Marca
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

export default AddBrandForm;

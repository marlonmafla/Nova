import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Ruler, Plus } from 'lucide-react';
import { sizesStore } from '@/features/admin/sizes/context/SizesStore';

interface IAddSizesForm {
  showAddModal: boolean;
  actionOnClose: () => void;
}

const AddSizeForm: React.FC<IAddSizesForm> = ({ showAddModal, actionOnClose }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Context
  const addSize = sizesStore(state => state.addSize);
  const errorMessageSizes = sizesStore(state => state.errorMessageSizes);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre.trim() || !formData.descripcion.trim()) {
      alert('Por favor completa todos los campos requeridos');
      return;
    }

    setIsLoading(true);
    
    try {
      await addSize(formData);
      
      if (!errorMessageSizes) {
        setFormData({ nombre: '', descripcion: '' });
        actionOnClose();
        alert('Talla agregada correctamente');
      } else {
        alert(`Error: ${errorMessageSizes}`);
      }
    } catch (error) {
      alert('Error al agregar la talla');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog.Root open={showAddModal} onOpenChange={actionOnClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-6 w-full max-w-md z-50 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Ruler className="w-6 h-6 text-blue-600" />
              </div>
              <Dialog.Title className="text-xl font-semibold text-gray-900">
                Agregar Nueva Talla
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de la Talla *
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                placeholder="Ej: XS, S, M, L, XL, XXL"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>

            <div>
              <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción *
              </label>
              <textarea
                id="descripcion"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleInputChange}
                placeholder="Describe las características de esta talla..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
              </Dialog.Close>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                {isLoading ? 'Agregando...' : 'Agregar Talla'}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AddSizeForm;

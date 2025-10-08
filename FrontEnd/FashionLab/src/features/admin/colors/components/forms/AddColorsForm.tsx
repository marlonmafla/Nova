import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Palette, Plus } from 'lucide-react';
import { colorsStore } from '@/features/admin/colors/context/colorsStore';

interface IAddColorsForm {
  showAddModal: boolean;
  actionOnClose: () => void;
}

const AddColorForm: React.FC<IAddColorsForm> = ({ showAddModal, actionOnClose }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Context
  const addColor = colorsStore(state => state.addColor);
  const errorMessageColors = colorsStore(state => state.errorMessageColors);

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
      await addColor(formData);
      
      if (!errorMessageColors) {
        setFormData({ nombre: '', descripcion: '' });
        actionOnClose();
        alert('Color agregado correctamente');
      } else {
        alert(`Error: ${errorMessageColors}`);
      }
    } catch (error) {
      alert('Error al agregar el color');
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
              <div className="p-2 bg-purple-100 rounded-lg">
                <Palette className="w-6 h-6 text-purple-600" />
              </div>
              <Dialog.Title className="text-xl font-semibold text-gray-900">
                Agregar Nuevo Color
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
                Nombre del Color *
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                placeholder="Ej: Rojo, Azul, Verde, Negro..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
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
                placeholder="Describe las características de este color..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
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
                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                {isLoading ? 'Agregando...' : 'Agregar Color'}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AddColorForm;
          type="text"
          ref={colorsRef.codigo_color}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="🌈 Nombre del Color" required={true} />
        <SearchBar
          placeholder="💡 Ej: Rojo Pasión, Azul Cielo, Verde Esmeralda"
          type="text"
          ref={colorsRef.nombre}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="🎨 Valor Hexadecimal" required={true} />
        <div className="flex gap-2 items-center">
          <SearchBar
            placeholder="💡 Ej: #FF5733, #3498DB, #2ECC71"
            type="text"
            ref={colorsRef.valor_hex}
            required={true}
            onChange={handleColorChange}
          />
          <input
            type="color"
            value={colorPreview}
            onChange={handleColorChange}
            className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
          />
        </div>
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="🔢 Valor RGB" required={false} />
        <SearchBar
          placeholder="💡 Ej: 255, 87, 51"
          type="text"
          ref={colorsRef.valor_rgb}
          required={false}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="💡 Brillo" required={false} />
        <SearchBar
          placeholder="💡 Calculado automáticamente"
          type="number"
          ref={colorsRef.brillo}
          required={false}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="📝 Descripción" required={true} />
        <SearchBar
          placeholder="💡 Ej: Color vibrante perfecto para prendas casuales y elegantes"
          type="text"
          ref={colorsRef.descripcion}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="🌟 Estado" required={true} />
        <SelectInput
          placeholder="Selecciona el estado"
          ref={colorsRef.estado}
          required={true}
          options={[
            { value: 'activo', label: '✅ Activo' },
            { value: 'inactivo', label: '❌ Inactivo' }
          ]}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="🗓️ Temporada" required={false} />
        <SelectInput
          placeholder="Selecciona la temporada"
          ref={colorsRef.temporada}
          required={false}
          options={[
            { value: 'primavera', label: '🌸 Primavera' },
            { value: 'verano', label: '☀️ Verano' },
            { value: 'otoño', label: '🍂 Otoño' },
            { value: 'invierno', label: '❄️ Invierno' },
            { value: 'todo_el_año', label: '🌍 Todo el año' }
          ]}
        />
      </InputContainer>

    </BaseForm>
  );
};

export default AddColorForm;

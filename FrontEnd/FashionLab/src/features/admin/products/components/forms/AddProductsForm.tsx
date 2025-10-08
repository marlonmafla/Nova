// React
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
// UI Components
import * as Select from '@radix-ui/react-select';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, X, Plus, Package, Tag, Palette, Ruler, Building2 } from 'lucide-react';
// Products
import { IAddProductsForm } from '@/features/admin/products/interfaces/forms/IAddProductsForm';
import { productsStore } from '@/features/admin/products/context/productsStore';
// Services
import { getDataService } from '@/shared/services/getDataService';
// Shared
import { addAlert } from '@/shared/sweet/AddAlert';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

interface FormData {
  nombre: string;
  referencia: string;
  precio_unitario: number;
  descripcion: string;
  categoria_id: string;
  marca_id: string;
  talla_id: string;
  color_id: string;
  stock: number;
}

const AddProductForm: React.FC<IAddProductsForm> = ({ showAddModal, actionOnClose }) => {
  // ========== USESTATE ========== //
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    referencia: '',
    precio_unitario: 0,
    descripcion: '',
    categoria_id: '',
    marca_id: '',
    talla_id: '',
    color_id: '',
    stock: 0
  });

  const [isLoading, setIsLoading] = useState(false);

  // ========== QUERIES ========== //
  const { data: categorias = [] } = useQuery({
    queryKey: ['categorias'],
    queryFn: () => getDataService('categories')
  });

  const { data: marcas = [] } = useQuery({
    queryKey: ['marcas'],
    queryFn: () => getDataService('brands')
  });

  const { data: tallas = [] } = useQuery({
    queryKey: ['tallas'],
    queryFn: () => getDataService('sizes')
  });

  const { data: colores = [] } = useQuery({
    queryKey: ['colores'],
    queryFn: () => getDataService('colors')
  });

  // ========== CONTEXT ========== //
  const addProduct = productsStore(state => state.addProduct);
  const errorMessageProducts = productsStore(state => state.errorMessageProducts);

  // ========== HANDLERS ========== //
  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.nombre || !formData.referencia || !formData.precio_unitario || 
        !formData.categoria_id || !formData.marca_id || !formData.talla_id || !formData.color_id) {
      errorAlert('Error', 'Todos los campos son obligatorios', () => {});
      return;
    }

    setIsLoading(true);
    
    try {
      await addProduct(formData);
      
      if (errorMessageProducts) {
        errorAlert('Error agregando el producto', errorMessageProducts, () => {});
      } else {
        addAlert(
          '¡Agregado correctamente!',
          'Se ha agregado el producto correctamente',
          actionOnClose
        );
      }
    } catch (error) {
      errorAlert('Error', 'Error al agregar el producto', () => {});
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog.Root open={showAddModal} onOpenChange={actionOnClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <Dialog.Title className="text-2xl font-bold text-gray-900">
                Agregar Producto
              </Dialog.Title>
            </div>
            <Dialog.Close className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </Dialog.Close>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Información básica */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Nombre del Producto *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Ej: Camiseta Deportiva"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Referencia *
                </label>
                <input
                  type="text"
                  value={formData.referencia}
                  onChange={(e) => handleInputChange('referencia', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Ej: CAM-001"
                  required
                />
              </div>
            </div>

            {/* Precio y Stock */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  Precio Unitario *
                </label>
                <input
                  type="number"
                  value={formData.precio_unitario}
                  onChange={(e) => handleInputChange('precio_unitario', parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  Stock Inicial
                </label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => handleInputChange('stock', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>

            {/* Descripción */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">
                Descripción
              </label>
              <textarea
                value={formData.descripcion}
                onChange={(e) => handleInputChange('descripcion', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Descripción del producto..."
                rows={3}
              />
            </div>

            {/* Selects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Categoría */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Categoría *
                </label>
                <Select.Root value={formData.categoria_id} onValueChange={(value) => handleInputChange('categoria_id', value)}>
                  <Select.Trigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all flex items-center justify-between">
                    <Select.Value placeholder="Seleccionar categoría" />
                    <Select.Icon>
                      <ChevronDown className="w-4 h-4" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                      <Select.Viewport className="p-2">
                        {categorias.map((categoria: any) => (
                          <Select.Item
                            key={categoria.id}
                            value={categoria.id.toString()}
                            className="px-3 py-2 rounded cursor-pointer hover:bg-blue-50 focus:bg-blue-50 outline-none"
                          >
                            <Select.ItemText>{categoria.nombre}</Select.ItemText>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>

              {/* Marca */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Marca *
                </label>
                <Select.Root value={formData.marca_id} onValueChange={(value) => handleInputChange('marca_id', value)}>
                  <Select.Trigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all flex items-center justify-between">
                    <Select.Value placeholder="Seleccionar marca" />
                    <Select.Icon>
                      <ChevronDown className="w-4 h-4" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                      <Select.Viewport className="p-2">
                        {marcas.map((marca: any) => (
                          <Select.Item
                            key={marca.id}
                            value={marca.id.toString()}
                            className="px-3 py-2 rounded cursor-pointer hover:bg-blue-50 focus:bg-blue-50 outline-none"
                          >
                            <Select.ItemText>{marca.nombre}</Select.ItemText>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>

              {/* Talla */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Ruler className="w-4 h-4" />
                  Talla *
                </label>
                <Select.Root value={formData.talla_id} onValueChange={(value) => handleInputChange('talla_id', value)}>
                  <Select.Trigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all flex items-center justify-between">
                    <Select.Value placeholder="Seleccionar talla" />
                    <Select.Icon>
                      <ChevronDown className="w-4 h-4" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                      <Select.Viewport className="p-2">
                        {tallas.map((talla: any) => (
                          <Select.Item
                            key={talla.id}
                            value={talla.id.toString()}
                            className="px-3 py-2 rounded cursor-pointer hover:bg-blue-50 focus:bg-blue-50 outline-none"
                          >
                            <Select.ItemText>{talla.nombre}</Select.ItemText>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>

              {/* Color */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Color *
                </label>
                <Select.Root value={formData.color_id} onValueChange={(value) => handleInputChange('color_id', value)}>
                  <Select.Trigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all flex items-center justify-between">
                    <Select.Value placeholder="Seleccionar color" />
                    <Select.Icon>
                      <ChevronDown className="w-4 h-4" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                      <Select.Viewport className="p-2">
                        {colores.map((color: any) => (
                          <Select.Item
                            key={color.id}
                            value={color.id.toString()}
                            className="px-3 py-2 rounded cursor-pointer hover:bg-blue-50 focus:bg-blue-50 outline-none flex items-center gap-2"
                          >
                            <div 
                              className="w-4 h-4 rounded-full border border-gray-300"
                              style={{ backgroundColor: color.codigo_hex || '#000' }}
                            />
                            <Select.ItemText>{color.nombre}</Select.ItemText>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>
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
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Agregando...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Agregar Producto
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

export default AddProductForm;

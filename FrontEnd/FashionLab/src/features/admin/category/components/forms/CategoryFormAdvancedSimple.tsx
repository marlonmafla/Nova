import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { ICategoryModel } from '../../models/ICategoryModel';
import { productsApi, Product } from '@/services/api';

interface CategoryFormAdvancedProps {
  category?: ICategoryModel;
  onSubmit: (category: ICategoryModel) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const CategoryFormAdvanced: React.FC<CategoryFormAdvancedProps> = ({
  category,
  onSubmit,
  onCancel,
  isEditing = false,
}) => {
  const [formData, setFormData] = useState<ICategoryModel>({
    nombre: category?.nombre || '',
    imagen: category?.imagen || '',
    estado: category?.estado || 'activo',
    codigo_categoria: category?.codigo_categoria,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [selectedImage, setSelectedImage] = useState<string>(category?.imagen || '');

  const handleInputChange = (field: keyof ICategoryModel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const payload: ICategoryModel = {
      nombre: formData.nombre.trim(),
      imagen: selectedImage || formData.imagen,
      estado: formData.estado || 'activo',
      codigo_categoria: formData.codigo_categoria,
    };
    onSubmit(payload);
  };

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await productsApi.getFeatured(24);
        setProducts(data || []);
      } catch (e) {
        setProducts([]);
      }
    };
    load();
  }, []);

  const getImage = (p: Product) => p.imagen_principal || p.imagen_url || (p.imagenes && p.imagenes[0]) || '';
  const filtered = products.filter(p => p.nombre.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 24 }}
        className="bg-white/95 dark:bg-slate-800/95 rounded-2xl shadow-2xl border w-full max-w-4xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{isEditing ? 'Editar Categoría' : 'Nueva Categoría'}</h2>
            <p className="text-white/80 mt-1">Información Básica</p>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-white/20 rounded-full">
            <FaTimes className="text-xl" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">Nombre de la Categoría *</label>
              <input
                type="text"
                value={formData.nombre}
                onChange={e => handleInputChange('nombre', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 dark:bg-purple-900/30 ${errors.nombre ? 'border-red-400' : 'border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500'} focus:outline-none`}
                placeholder="Ej: Ropa Deportiva"
              />
              {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">Código de Categoría</label>
              <input
                type="text"
                value={formData.codigo_categoria || ''}
                readOnly
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 bg-white/50 dark:bg-purple-900/30"
                placeholder="Se genera automáticamente"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">Imagen de la Categoría (selecciona desde productos)</label>
            {selectedImage && (
              <div className="mb-4">
                <img src={selectedImage} alt="Imagen seleccionada" className="w-full h-40 object-cover rounded-xl border" />
              </div>
            )}
            <div className="flex items-center gap-3 mb-4">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Buscar producto por nombre"
                className="flex-1 px-4 py-2 rounded-lg border"
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filtered.map(p => {
                const img = getImage(p);
                if (!img) return null;
                const selected = selectedImage === img;
                return (
                  <button
                    key={p.codigo_producto}
                    onClick={() => { setSelectedImage(img); handleInputChange('imagen', img); }}
                    className={`relative rounded-xl overflow-hidden border ${selected ? 'border-fuchsia-600 ring-2 ring-fuchsia-400' : 'border-gray-200'}`}
                  >
                    <img src={img} alt={p.nombre} className="w-full h-24 object-cover" />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white text-xs px-2 py-1 truncate">{p.nombre}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button onClick={onCancel} className="px-4 py-2 rounded-lg border">Cancelar</button>
            <button onClick={handleSubmit} className="px-4 py-2 rounded-lg bg-fuchsia-600 text-white">Guardar</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CategoryFormAdvanced;
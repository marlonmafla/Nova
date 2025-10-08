import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaCheck, FaImage, FaPalette, FaBox, FaTimes } from 'react-icons/fa';
import { ICategoryModel } from '../../models/ICategoryModel';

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
  isEditing = false
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ICategoryModel>({
    nombre: category?.nombre || '',
    descripcion: category?.descripcion || '',
    imagen: category?.imagen || '',
    estado: category?.estado || 'activo',
    color_categoria: category?.color_categoria || '#8B5CF6',
    icono: category?.icono || 'fas fa-box',
    orden: category?.orden || 1,
    categoria_padre_id: category?.categoria_padre_id || '',
    ...category
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imagePreview, setImagePreview] = useState<string>(category?.imagen || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    { id: 1, title: 'Información Básica', icon: FaBox },
    { id: 2, title: 'Diseño y Apariencia', icon: FaPalette },
    { id: 3, title: 'Configuración Avanzada', icon: FaCheck }
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.nombre.trim()) {
        newErrors.nombre = 'El nombre es obligatorio';
      }
      if (formData.nombre.length < 2) {
        newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleInputChange = (field: keyof ICategoryModel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        handleInputChange('imagen', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (validateStep(1) && validateStep(2) && validateStep(3)) {
      onSubmit(formData);
    }
  };

  const iconOptions = [
    'fas fa-box', 'fas fa-tshirt', 'fas fa-shoe-prints', 'fas fa-hat-cowboy',
    'fas fa-glasses', 'fas fa-ring', 'fas fa-gem', 'fas fa-crown',
    'fas fa-heart', 'fas fa-star', 'fas fa-leaf', 'fas fa-fire'
  ];

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-4xl max-h-[85vh] overflow-hidden my-4"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {isEditing ? 'Editar Categoría' : 'Nueva Categoría'}
              </h2>
              <p className="text-white/80 mt-1">
                {steps.find(s => s.id === currentStep)?.title}
              </p>
            </div>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mt-6 space-x-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                  currentStep >= step.id 
                    ? 'bg-white text-purple-600 border-white' 
                    : 'border-purple-200 text-purple-200'
                }`}>
                  <step.icon className="text-sm" />
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-2 transition-all duration-300 ${
                    currentStep > step.id ? 'bg-white' : 'bg-purple-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            {/* Step 1: Información Básica */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Nombre de la Categoría *
                    </label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm ${
                        errors.nombre 
                          ? 'border-red-400 focus:border-red-500' 
                          : 'border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500'
                      } focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20`}
                      placeholder="Ej: Ropa Deportiva"
                    />
                    {errors.nombre && (
                      <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Código de Categoría
                    </label>
                    <input
                      type="text"
                      value={formData.codigo_categoria || ''}
                      onChange={(e) => handleInputChange('codigo_categoria', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                      placeholder="Ej: RD001"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={formData.descripcion || ''}
                    onChange={(e) => handleInputChange('descripcion', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm resize-none"
                    placeholder="Describe esta categoría..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                    Estado
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="estado"
                        value="activo"
                        checked={formData.estado === 'activo'}
                        onChange={(e) => handleInputChange('estado', e.target.value)}
                        className="mr-2 text-fuchsia-500"
                      />
                      <span className="text-gray-700 dark:text-purple-100">Activo</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="estado"
                        value="inactivo"
                        checked={formData.estado === 'inactivo'}
                        onChange={(e) => handleInputChange('estado', e.target.value)}
                        className="mr-2 text-fuchsia-500"
                      />
                      <span className="text-gray-700 dark:text-purple-100">Inactivo</span>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Diseño y Apariencia */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Imagen de la Categoría
                    </label>
                    <div className="space-y-4">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-purple-300/30 rounded-xl hover:border-fuchsia-500 transition-colors duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                      >
                        <FaImage className="mx-auto text-2xl text-gray-400 dark:text-purple-300 mb-2" />
                        <p className="text-gray-600 dark:text-purple-200">
                          Haz clic para subir una imagen
                        </p>
                      </button>
                      {imagePreview && (
                        <div className="relative">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-32 object-cover rounded-xl"
                          />
                          <button
                            onClick={() => {
                              setImagePreview('');
                              handleInputChange('imagen', '');
                            }}
                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                          >
                            <FaTimes className="text-xs" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Color de la Categoría
                    </label>
                    <div className="space-y-3">
                      <input
                        type="color"
                        value={formData.color_categoria}
                        onChange={(e) => handleInputChange('color_categoria', e.target.value)}
                        className="w-full h-12 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 cursor-pointer"
                      />
                      <div className="flex flex-wrap gap-2">
                        {['#8B5CF6', '#EC4899', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'].map(color => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => handleInputChange('color_categoria', color)}
                            className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ${
                              formData.color_categoria === color ? 'border-gray-800 scale-110' : 'border-gray-300'
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                    Icono de la Categoría
                  </label>
                  <div className="grid grid-cols-6 gap-3">
                    {iconOptions.map(icon => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => handleInputChange('icono', icon)}
                        className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                          formData.icono === icon 
                            ? 'border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-900/30' 
                            : 'border-gray-200 dark:border-purple-300/30 hover:border-fuchsia-300'
                        } bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm`}
                      >
                        <i className={`${icon} text-xl text-gray-600 dark:text-purple-200`}></i>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Configuración Avanzada */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Orden de Visualización
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.orden || 1}
                      onChange={(e) => handleInputChange('orden', parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Categoría Padre (Opcional)
                    </label>
                    <select
                      value={formData.categoria_padre_id || ''}
                      onChange={(e) => handleInputChange('categoria_padre_id', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                    >
                      <option value="">Sin categoría padre</option>
                      <option value="1">Ropa</option>
                      <option value="2">Accesorios</option>
                      <option value="3">Calzado</option>
                    </select>
                  </div>
                </div>

                {/* Preview */}
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-purple-100 mb-4">
                    Vista Previa de la Categoría
                  </h3>
                  <div className="bg-white dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 rounded-xl p-4 shadow-lg">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl"
                        style={{ backgroundColor: formData.color_categoria }}
                      >
                        {formData.imagen ? (
                          <img src={formData.imagen} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                        ) : (
                          <i className={formData.icono}></i>
                        )}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                          {formData.nombre || 'Nombre de la categoría'}
                        </h4>
                        <p className="text-gray-600 dark:text-purple-200">
                          {formData.descripcion || 'Descripción de la categoría'}
                        </p>
                        <div className={`inline-block px-2 py-1 rounded-full text-xs font-semibold text-white mt-2 ${
                          formData.estado === 'activo' 
                            ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                            : 'bg-gradient-to-r from-red-400 to-rose-500'
                        }`}>
                          {formData.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-purple-900/20 px-6 py-4 flex items-center justify-between">
          <div className="flex gap-3">
            {currentStep > 1 && (
              <motion.button
                onClick={handlePrev}
                className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaArrowLeft />
                Anterior
              </motion.button>
            )}
          </div>

          <div className="flex gap-3">
            <motion.button
              onClick={onCancel}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cancelar
            </motion.button>
            
            {currentStep < 3 ? (
              <motion.button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-lg hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Siguiente
                <FaArrowRight />
              </motion.button>
            ) : (
              <motion.button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaCheck />
                {isEditing ? 'Actualizar' : 'Crear'} Categoría
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CategoryFormAdvanced;

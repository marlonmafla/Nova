import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaCheck, FaPalette, FaEye, FaCog, FaTimes } from 'react-icons/fa';
import { IColorModel } from '../../models/IColorModel';

interface ColorFormAdvancedProps {
  color?: IColorModel;
  onSubmit: (color: IColorModel) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const ColorFormAdvanced: React.FC<ColorFormAdvancedProps> = ({
  color,
  onSubmit,
  onCancel,
  isEditing = false
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<IColorModel>({
    codigo_color: color?.codigo_color || '',
    nombre: color?.nombre || '',
    valor_hex: color?.valor_hex || '#8B5CF6',
    valor_rgb: color?.valor_rgb || '',
    brillo: color?.brillo || 0,
    descripcion: color?.descripcion || '',
    estado: color?.estado || 'activo',
    temporada: color?.temporada || 'todo_el_año',
    ...color
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [colorPreview, setColorPreview] = useState<string>(color?.valor_hex || '#8B5CF6');

  const steps = [
    { id: 1, title: 'Información Básica', icon: FaPalette },
    { id: 2, title: 'Propiedades del Color', icon: FaEye },
    { id: 3, title: 'Configuración Final', icon: FaCog }
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.codigo_color.trim()) {
        newErrors.codigo_color = 'El código es obligatorio';
      }
      if (!formData.nombre.trim()) {
        newErrors.nombre = 'El nombre es obligatorio';
      }
      if (formData.nombre.length < 2) {
        newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
      }
    }

    if (step === 2) {
      if (!formData.valor_hex.trim()) {
        newErrors.valor_hex = 'El valor hexadecimal es obligatorio';
      }
      if (!formData.descripcion.trim()) {
        newErrors.descripcion = 'La descripción es obligatoria';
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

  const handleInputChange = (field: keyof IColorModel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Auto-calcular RGB y brillo cuando cambia el hex
    if (field === 'valor_hex') {
      setColorPreview(value);
      const rgb = hexToRgb(value);
      if (rgb) {
        const rgbString = `${rgb.r}, ${rgb.g}, ${rgb.b}`;
        const brightness = Math.round((rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000);
        
        setFormData(prev => ({
          ...prev,
          valor_rgb: rgbString,
          brillo: brightness
        }));
      }
    }
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const handleSubmit = () => {
    if (validateStep(1) && validateStep(2) && validateStep(3)) {
      onSubmit(formData);
    }
  };

  const temporadaOptions = [
    { value: 'primavera', label: '🌸 Primavera', color: '#FF69B4' },
    { value: 'verano', label: '☀️ Verano', color: '#FFD700' },
    { value: 'otoño', label: '🍂 Otoño', color: '#FF8C00' },
    { value: 'invierno', label: '❄️ Invierno', color: '#87CEEB' },
    { value: 'todo_el_año', label: '🌍 Todo el año', color: '#32CD32' }
  ];

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-4xl max-h-[85vh] overflow-hidden my-4"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {isEditing ? 'Editar Color' : 'Nuevo Color'}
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
                    ? 'bg-white text-pink-600 border-white' 
                    : 'border-pink-200 text-pink-200'
                }`}>
                  <step.icon className="text-sm" />
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-2 transition-all duration-300 ${
                    currentStep > step.id ? 'bg-white' : 'bg-pink-300'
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
                    <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                      Código del Color *
                    </label>
                    <input
                      type="text"
                      value={formData.codigo_color}
                      onChange={(e) => handleInputChange('codigo_color', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-pink-900/30 backdrop-blur-sm ${
                        errors.codigo_color 
                          ? 'border-red-400 focus:border-red-500' 
                          : 'border-gray-200 dark:border-pink-300/30 focus:border-pink-500'
                      } focus:outline-none focus:ring-2 focus:ring-pink-500/20`}
                      placeholder="Ej: C001, C002, C003"
                    />
                    {errors.codigo_color && (
                      <p className="text-red-500 text-sm mt-1">{errors.codigo_color}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                      Nombre del Color *
                    </label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-pink-900/30 backdrop-blur-sm ${
                        errors.nombre 
                          ? 'border-red-400 focus:border-red-500' 
                          : 'border-gray-200 dark:border-pink-300/30 focus:border-pink-500'
                      } focus:outline-none focus:ring-2 focus:ring-pink-500/20`}
                      placeholder="Ej: Rojo Pasión, Azul Cielo"
                    />
                    {errors.nombre && (
                      <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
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
                        className="mr-2 text-pink-500"
                      />
                      <span className="text-gray-700 dark:text-pink-100">Activo</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="estado"
                        value="inactivo"
                        checked={formData.estado === 'inactivo'}
                        onChange={(e) => handleInputChange('estado', e.target.value)}
                        className="mr-2 text-pink-500"
                      />
                      <span className="text-gray-700 dark:text-pink-100">Inactivo</span>
                    </label>
                  </div>
                </div>

                {/* Vista previa del color */}
                <div className="flex justify-center">
                  <div className="text-center">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                      Vista Previa
                    </label>
                    <div 
                      className="w-24 h-24 rounded-full border-4 border-white shadow-lg mx-auto"
                      style={{ backgroundColor: colorPreview }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Propiedades del Color */}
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
                    <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                      Valor Hexadecimal *
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={formData.valor_hex}
                        onChange={(e) => handleInputChange('valor_hex', e.target.value)}
                        className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-pink-900/30 backdrop-blur-sm ${
                          errors.valor_hex 
                            ? 'border-red-400 focus:border-red-500' 
                            : 'border-gray-200 dark:border-pink-300/30 focus:border-pink-500'
                        } focus:outline-none focus:ring-2 focus:ring-pink-500/20`}
                        placeholder="#FF5733"
                      />
                      <input
                        type="color"
                        value={colorPreview}
                        onChange={(e) => handleInputChange('valor_hex', e.target.value)}
                        className="w-12 h-12 rounded-xl border-2 border-gray-200 cursor-pointer"
                      />
                    </div>
                    {errors.valor_hex && (
                      <p className="text-red-500 text-sm mt-1">{errors.valor_hex}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                      Valor RGB (Auto-calculado)
                    </label>
                    <input
                      type="text"
                      value={formData.valor_rgb}
                      readOnly
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-pink-300/30 bg-gray-50 dark:bg-pink-900/20 backdrop-blur-sm text-gray-600 dark:text-pink-200"
                      placeholder="255, 87, 51"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                    Brillo (Auto-calculado)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={formData.brillo}
                      readOnly
                      className="w-32 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-pink-300/30 bg-gray-50 dark:bg-pink-900/20 backdrop-blur-sm text-gray-600 dark:text-pink-200"
                    />
                    <div className="flex-1 bg-gray-200 dark:bg-pink-900/30 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(formData.brillo / 255) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-pink-200">
                      {formData.brillo}/255
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">
                    Descripción *
                  </label>
                  <textarea
                    value={formData.descripcion || ''}
                    onChange={(e) => handleInputChange('descripcion', e.target.value)}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-pink-900/30 backdrop-blur-sm resize-none ${
                      errors.descripcion 
                        ? 'border-red-400 focus:border-red-500' 
                        : 'border-gray-200 dark:border-pink-300/30 focus:border-pink-500'
                    } focus:outline-none focus:ring-2 focus:ring-pink-500/20`}
                    placeholder="Describe este color y sus características..."
                  />
                  {errors.descripcion && (
                    <p className="text-red-500 text-sm mt-1">{errors.descripcion}</p>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 3: Configuración Final */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-4">
                    Temporada
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {temporadaOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          formData.temporada === option.value
                            ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/30'
                            : 'border-gray-200 dark:border-pink-300/30 hover:border-pink-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="temporada"
                          value={option.value}
                          checked={formData.temporada === option.value}
                          onChange={(e) => handleInputChange('temporada', e.target.value)}
                          className="sr-only"
                        />
                        <div 
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: option.color }}
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-pink-100">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Resumen final */}
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-pink-200 dark:border-pink-300/30">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
                    Resumen del Color
                  </h3>
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-16 h-16 rounded-xl border-4 border-white shadow-lg"
                      style={{ backgroundColor: formData.valor_hex }}
                    />
                    <div>
                      <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                        {formData.nombre || 'Nombre del color'}
                      </h4>
                      <p className="text-gray-600 dark:text-pink-200">
                        {formData.codigo_color || 'Código'} • {formData.valor_hex || '#000000'}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-pink-300">
                        {formData.descripcion || 'Sin descripción'}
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-pink-900/20 px-6 py-4 flex items-center justify-between">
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
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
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
                {isEditing ? 'Actualizar' : 'Crear'} Color
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ColorFormAdvanced;

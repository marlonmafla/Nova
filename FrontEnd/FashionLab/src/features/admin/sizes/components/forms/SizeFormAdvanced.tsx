import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { ISizeModel } from '../../models/ISizeModel';

interface SizeFormAdvancedProps {
  size?: ISizeModel;
  onSubmit: (size: ISizeModel) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const SizeFormAdvanced: React.FC<SizeFormAdvancedProps> = ({
  size,
  onSubmit,
  onCancel,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<ISizeModel>({
    codigo_talla: size?.codigo_talla || '',
    nombre: size?.nombre || '',
    abreviacion: size?.abreviacion || '',
    descripcion: size?.descripcion || '',
    estado: size?.estado || 'activo',
    tipo_talla: size?.tipo_talla || 'ropa',
    sistema_medida: size?.sistema_medida || 'internacional',
    orden: size?.orden || 1,
    genero: size?.genero || 'unisex',
    rango_edad: size?.rango_edad || 'adulto',
    es_popular: size?.es_popular || false,
    color_identificacion: size?.color_identificacion || '#3B82F6',
    equivalencias: size?.equivalencias || {},
    medidas: size?.medidas || {},
    ...size
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { id: 1, title: 'Información Básica' }
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombre.trim() || !formData.abreviacion.trim()) {
      newErrors.nombre = 'Selecciona una talla';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof ISizeModel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleEquivalenciaChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      equivalencias: {
        ...prev.equivalencias,
        [field]: value
      }
    }));
  };

  const handleMedidaChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      medidas: {
        ...prev.medidas,
        [field]: value
      }
    }));
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(formData);
    }
  };

  const tallaOptions = [
    { value: 'XS', label: 'Extra Small' },
    { value: 'S', label: 'Small' },
    { value: 'M', label: 'Medium' },
    { value: 'L', label: 'Large' },
    { value: 'XL', label: 'Extra Large' },
    { value: 'XXL', label: 'Double Extra Large' }
  ];

  // Opciones para "Tipo de Talla" usadas en la sección básica
  const tipoTallaOptions = [
    { value: 'ropa', label: 'Ropa', color: '#3B82F6' },
    { value: 'calzado', label: 'Calzado', color: '#F59E0B' },
    { value: 'accesorios', label: 'Accesorios', color: '#10B981' },
    { value: 'universal', label: 'Universal', color: '#8B5CF6' }
  ];

  useEffect(() => {
    if (!formData.codigo_talla || formData.codigo_talla.trim() === '') {
      const generated = `T${Math.floor(1000 + Math.random() * 9000)}`;
      setFormData(prev => ({ ...prev, codigo_talla: generated }));
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-4xl max-h-[85vh] overflow-hidden my-4"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {isEditing ? 'Editar Talla' : 'Nueva Talla'}
              </h2>
              <p className="text-white/80 mt-1">Información Básica</p>
            </div>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Formulario simplificado: sin barra de progreso */}
        </div>

        {/* Form Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            {/* Información Básica */}
            <motion.div
              key="basic"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-blue-100 mb-2">
                      Código de Talla
                    </label>
                    <input
                      type="text"
                      value={formData.codigo_talla}
                      readOnly
                      disabled
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-gray-100 dark:bg-blue-900/20 backdrop-blur-sm border-gray-200 dark:border-blue-300/30`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-blue-100 mb-2">
                      Talla
                    </label>
                    <select
                      value={formData.abreviacion}
                      onChange={(e) => {
                        const opt = tallaOptions.find(o => o.value === e.target.value);
                        if (opt) {
                          handleInputChange('abreviacion', opt.value);
                          handleInputChange('nombre', opt.label);
                        }
                      }}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-blue-900/30 backdrop-blur-sm border-gray-200 dark:border-blue-300/30 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    >
                      <option value="" disabled>Selecciona una talla</option>
                      {tallaOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label} ({opt.value})</option>
                      ))}
                    </select>
                    {errors.nombre && (
                      <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>
                    )}
                  </div>
                </div>

                {/* Descripción */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-blue-100 mb-2">
                    Descripción (opcional)
                  </label>
                  <textarea
                    value={formData.descripcion || ''}
                    onChange={(e) => handleInputChange('descripcion', e.target.value)}
                    rows={3}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-blue-900/30 backdrop-blur-sm resize-none border-gray-200 dark:border-blue-300/30 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="Describe esta talla..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-blue-100 mb-2">
                    Tipo de Talla
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {tipoTallaOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          formData.tipo_talla === option.value
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                            : 'border-gray-200 dark:border-blue-300/30 hover:border-blue-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="tipo_talla"
                          value={option.value}
                          checked={formData.tipo_talla === option.value}
                          onChange={(e) => handleInputChange('tipo_talla', e.target.value)}
                          className="sr-only"
                        />
                        <div 
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: option.color }}
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-blue-100">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Estado oculto: mantenemos el valor por defecto en datos */}
            </motion.div>

            {/* Se eliminaron los pasos avanzados para simplificar el formulario */}
          </AnimatePresence>
        </div>

        {/* Footer simplificado */}
        <div className="bg-gray-50 dark:bg-blue-900/20 px-6 py-4 flex items-center justify-end gap-3">
          <motion.button
            onClick={onCancel}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Cancelar
          </motion.button>
          <motion.button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaCheck />
            {isEditing ? 'Actualizar' : 'Crear'} Talla
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default SizeFormAdvanced;

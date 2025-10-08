import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { IBrandModel } from '../../models/IBrandModel';

interface BrandFormAdvancedProps {
  brand?: IBrandModel;
  onSubmit: (brand: IBrandModel) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const BrandFormAdvanced: React.FC<BrandFormAdvancedProps> = ({
  brand,
  onSubmit,
  onCancel,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<IBrandModel>({
    codigo_marca: brand?.codigo_marca || '',
    nombre: brand?.nombre || '',
    descripcion: brand?.descripcion || '',
    estado: brand?.estado || 'activo',
    logo: brand?.logo || '',
    imagen_banner: brand?.imagen_banner || '',
    pais_origen: brand?.pais_origen || '',
    año_fundacion: brand?.año_fundacion || new Date().getFullYear(),
    sitio_web: brand?.sitio_web || '',
    email_contacto: brand?.email_contacto || '',
    telefono_contacto: brand?.telefono_contacto || '',
    categoria_principal: brand?.categoria_principal || 'ropa',
    segmento_mercado: brand?.segmento_mercado || 'medio',
    genero_objetivo: brand?.genero_objetivo || 'unisex',
    rango_edad: brand?.rango_edad || 'adulto',
    color_primario: brand?.color_primario || '#3B82F6',
    color_secundario: brand?.color_secundario || '#8B5CF6',
    es_exclusiva: brand?.es_exclusiva || false,
    es_premium: brand?.es_premium || false,
    es_popular: brand?.es_popular || false,
    descuento_maximo: brand?.descuento_maximo || 0,
    comision_venta: brand?.comision_venta || 0,
    redes_sociales: brand?.redes_sociales || {},
    tags: brand?.tags || [],
    orden: brand?.orden || 1,
    ...brand
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [logoPreview, setLogoPreview] = useState<string>(brand?.logo || '');

  const validateBasic = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.codigo_marca?.trim()) {
      newErrors.codigo_marca = 'El código es obligatorio';
    }
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    }
    if (!formData.descripcion?.trim()) {
      newErrors.descripcion = 'La descripción es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Autogenerar código de marca si no existe
  useEffect(() => {
    if (!formData.codigo_marca?.trim()) {
      const generated = `M${Math.floor(100000 + Math.random() * 900000)}`;
      setFormData(prev => ({ ...prev, codigo_marca: generated }));
    }
  }, []);

  const handleInputChange = (field: keyof IBrandModel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const logoUrl = e.target.value;
    setLogoPreview(logoUrl);
    handleInputChange('logo', logoUrl);
  };

  const handleRedesSocialesChange = (platform: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      redes_sociales: {
        ...prev.redes_sociales,
        [platform]: value
      }
    }));
  };

  const handleTagsChange = (tagsString: string) => {
    const tagsArray = tagsString.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    handleInputChange('tags', tagsArray);
  };

  const handleSubmit = () => {
    if (validateBasic()) {
      onSubmit(formData);
    }
  };

  const categoriaOptions = [
    { value: 'ropa', label: '👕 Ropa', color: '#3B82F6' },
    { value: 'calzado', label: '👟 Calzado', color: '#EF4444' },
    { value: 'accesorios', label: '👜 Accesorios', color: '#F59E0B' },
    { value: 'deportiva', label: '🏃 Deportiva', color: '#10B981' },
    { value: 'formal', label: '👔 Formal', color: '#6B7280' },
    { value: 'casual', label: '👕 Casual', color: '#8B5CF6' },
    { value: 'lujo', label: '💎 Lujo', color: '#F59E0B' },
    { value: 'infantil', label: '👶 Infantil', color: '#EC4899' }
  ];

  const segmentoOptions = [
    { value: 'economico', label: '💵 Económico', color: '#10B981' },
    { value: 'medio', label: '💴 Medio', color: '#3B82F6' },
    { value: 'premium', label: '💶 Premium', color: '#8B5CF6' },
    { value: 'lujo', label: '💷 Lujo', color: '#F59E0B' }
  ];

  const generoOptions = [
    { value: 'unisex', label: '👫 Unisex', color: '#8B5CF6' },
    { value: 'masculino', label: '👨 Masculino', color: '#3B82F6' },
    { value: 'femenino', label: '👩 Femenino', color: '#EC4899' },
    { value: 'infantil', label: '👶 Infantil', color: '#F59E0B' }
  ];

  const paisOptions = [
    { value: 'colombia', label: '🇨🇴 Colombia' },
    { value: 'estados_unidos', label: '🇺🇸 Estados Unidos' },
    { value: 'españa', label: '🇪🇸 España' },
    { value: 'italia', label: '🇮🇹 Italia' },
    { value: 'francia', label: '🇫🇷 Francia' },
    { value: 'alemania', label: '🇩🇪 Alemania' },
    { value: 'china', label: '🇨🇳 China' },
    { value: 'japon', label: '🇯🇵 Japón' },
    { value: 'otro', label: '🌍 Otro' }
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
        <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {isEditing ? 'Editar Marca' : 'Nueva Marca'}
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
        </div>

        {/* Form Content - único paso */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key="single"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Código de Marca *
                    </label>
                    <input
                      type="text"
                      value={formData.codigo_marca}
                      readOnly
                      disabled
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm ${
                        errors.codigo_marca 
                          ? 'border-red-400 focus:border-red-500' 
                          : 'border-gray-200 dark:border-purple-300/30 focus:border-purple-500'
                      } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                      placeholder="Ej: M001, M002, M003"
                    />
                    {errors.codigo_marca && (
                      <p className="text-red-500 text-sm mt-1">{errors.codigo_marca}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Nombre de la Marca *
                    </label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm ${
                        errors.nombre 
                          ? 'border-red-400 focus:border-red-500' 
                          : 'border-gray-200 dark:border-purple-300/30 focus:border-purple-500'
                      } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                      placeholder="Ej: Nike, Adidas, Puma, Zara"
                    />
                    {errors.nombre && (
                      <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                    Descripción *
                  </label>
                  <textarea
                    value={formData.descripcion || ''}
                    onChange={(e) => handleInputChange('descripcion', e.target.value)}
                    rows={3}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm resize-none ${
                      errors.descripcion 
                        ? 'border-red-400 focus:border-red-500' 
                        : 'border-gray-200 dark:border-purple-300/30 focus:border-purple-500'
                    } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                    placeholder="Describe la marca y sus características principales..."
                  />
                  {errors.descripcion && (
                    <p className="text-red-500 text-sm mt-1">{errors.descripcion}</p>
                  )}
                </div>



              </motion.div>

            
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-4">
                    Categoría Principal *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {categoriaOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          formData.categoria_principal === option.value
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30'
                            : 'border-gray-200 dark:border-purple-300/30 hover:border-purple-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="categoria_principal"
                          value={option.value}
                          checked={formData.categoria_principal === option.value}
                          onChange={(e) => handleInputChange('categoria_principal', e.target.value)}
                          className="sr-only"
                        />
                        <div 
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: option.color }}
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-purple-100">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.categoria_principal && (
                    <p className="text-red-500 text-sm mt-1">{errors.categoria_principal}</p>
                  )}
                </div>

                

                

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Rango de Edad
                    </label>
                    <select
                      value={formData.rango_edad}
                      onChange={(e) => handleInputChange('rango_edad', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                    >
                      <option value="infantil">👶 Infantil</option>
                      <option value="juvenil">🧑 Juvenil</option>
                      <option value="adulto">👨 Adulto</option>
                      <option value="senior">👴 Senior</option>
                      <option value="todos">👥 Todos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Orden
                    </label>
                    <input
                      type="number"
                      value={formData.orden}
                      onChange={(e) => handleInputChange('orden', parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                      placeholder="1"
                      min="1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Descuento Máximo (%)
                    </label>
                    <input
                      type="number"
                      value={formData.descuento_maximo}
                      onChange={(e) => handleInputChange('descuento_maximo', parseFloat(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                      placeholder="0"
                      min="0"
                      max="100"
                    />
                  </div>

                  
                </div>
            

            {/* Paso 3 desactivado: Presencia Digital */}
            {false && (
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
                      Sitio Web
                    </label>
                    <input
                      type="url"
                      value={formData.sitio_web || ''}
                      onChange={(e) => handleInputChange('sitio_web', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                      placeholder="https://www.marca.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                      Email de Contacto
                    </label>
                    <input
                      type="email"
                      value={formData.email_contacto || ''}
                      onChange={(e) => handleInputChange('email_contacto', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                      placeholder="contacto@marca.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                    Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    value={formData.telefono_contacto || ''}
                    onChange={(e) => handleInputChange('telefono_contacto', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                    placeholder="+57 300 123 4567"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-purple-100 mb-4">
                    Redes Sociales
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-purple-200 mb-1">
                        📘 Facebook
                      </label>
                      <input
                        type="url"
                        value={formData.redes_sociales?.facebook || ''}
                        onChange={(e) => handleRedesSocialesChange('facebook', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-purple-900/30"
                        placeholder="https://facebook.com/marca"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-purple-200 mb-1">
                        📷 Instagram
                      </label>
                      <input
                        type="url"
                        value={formData.redes_sociales?.instagram || ''}
                        onChange={(e) => handleRedesSocialesChange('instagram', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-purple-900/30"
                        placeholder="https://instagram.com/marca"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-purple-200 mb-1">
                        🐦 Twitter
                      </label>
                      <input
                        type="url"
                        value={formData.redes_sociales?.twitter || ''}
                        onChange={(e) => handleRedesSocialesChange('twitter', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-purple-900/30"
                        placeholder="https://twitter.com/marca"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-purple-200 mb-1">
                        🎵 TikTok
                      </label>
                      <input
                        type="url"
                        value={formData.redes_sociales?.tiktok || ''}
                        onChange={(e) => handleRedesSocialesChange('tiktok', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-purple-900/30"
                        placeholder="https://tiktok.com/@marca"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-purple-100 mb-2">
                    Etiquetas (separadas por comas)
                  </label>
                  <input
                    type="text"
                    value={formData.tags?.join(', ') || ''}
                    onChange={(e) => handleTagsChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                    placeholder="moda, ropa, casual, deportiva"
                  />
                </div>

                {/* Resumen visual removido para simplificar el formulario */}
            </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-purple-900/20 px-6 py-4 flex items-center justify-end gap-3">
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
            {isEditing ? 'Actualizar' : 'Crear'} Marca
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default BrandFormAdvanced;

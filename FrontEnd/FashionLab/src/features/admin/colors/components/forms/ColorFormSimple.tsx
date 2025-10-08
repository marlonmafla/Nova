import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { IColorModel } from '../../models/IColorModel';

interface Props {
  color?: IColorModel;
  onSubmit: (color: IColorModel) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const ColorFormSimple: React.FC<Props> = ({ color, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState<IColorModel>({
    codigo_color: color?.codigo_color || '',
    nombre: color?.nombre || '',
    valor_hex: color?.valor_hex || '#8B5CF6',
    valor_rgb: color?.valor_rgb || '',
    brillo: color?.brillo || 0,
    descripcion: color?.descripcion || '',
    estado: color?.estado || 'activo',
    ...color,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [colorPreview, setColorPreview] = useState<string>(color?.valor_hex || '#8B5CF6');

  useEffect(() => {
    if (!formData.codigo_color?.trim()) {
      const generated = `C${Math.floor(100000 + Math.random() * 900000)}`;
      setFormData((prev) => ({ ...prev, codigo_color: generated }));
    }
  }, []);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : null;
  };

  const handleInputChange = (field: keyof IColorModel, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (field === 'valor_hex') {
      setColorPreview(value);
      const rgb = hexToRgb(value);
      if (rgb) {
        const rgbString = `${rgb.r}, ${rgb.g}, ${rgb.b}`;
        const brightness = Math.round((rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000);
        setFormData((prev) => ({ ...prev, valor_rgb: rgbString, brillo: brightness, nombre: `Color ${value}` }));
      }
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.codigo_color?.trim()) newErrors.codigo_color = 'El código es obligatorio';
    if (!formData.valor_hex?.trim()) newErrors.valor_hex = 'Selecciona un color';
    if (!formData.nombre?.trim()) newErrors.nombre = 'El nombre es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="bg-white dark:bg-pink-950 rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white relative">
        {/* Vista previa fija y más arriba */}
        <div className="hidden md:block text-center absolute top-1 right-14">
          <span className="block text-xs text-white/90 mb-1">Vista Previa</span>
          <div className="w-16 h-16 rounded-full border-2 border-white/70 shadow-md" style={{ backgroundColor: colorPreview }} />
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold">{isEditing ? 'Editar Color' : 'Nuevo Color'}</h2>
            <p className="text-white/80 mt-1">Información Básica</p>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <FaTimes className="text-xl" />
          </button>
        </div>
      </div>

      <div className="p-6 overflow-y-auto max-h-[60vh]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Código del color (izquierda) y Nombre (derecha) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">Código del Color</label>
            <input
              type="text"
              value={formData.codigo_color}
              disabled
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-pink-300/30 bg-gray-100 dark:bg-pink-900/30 text-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">Nombre del Color</label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => handleInputChange('nombre', e.target.value)}
              placeholder="Ej: Rojo Pasión"
              className={`w-full px-4 py-3 rounded-xl border ${errors.nombre ? 'border-red-400' : 'border-gray-200 dark:border-pink-300/30'} bg-white dark:bg-pink-900/30 text-gray-700 dark:text-white`}
            />
            {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
          </div>

          {/* Selector de color (columna derecha de la segunda fila) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">Selecciona el Color</label>
            <input
              type="color"
              value={formData.valor_hex}
              onChange={(e) => handleInputChange('valor_hex', e.target.value)}
              className="w-full h-12 p-1 rounded-xl border border-gray-200 dark:border-pink-300/30"
            />
            {errors.valor_hex && <p className="text-red-500 text-xs mt-1">{errors.valor_hex}</p>}
          </div>

          {/* Estado ocupa todo el ancho */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">Estado</label>
            <div className="flex gap-4">
              <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${formData.estado === 'activo' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-gray-200 dark:border-pink-300/30'}`}>
                <input type="radio" name="estado" value="activo" checked={formData.estado === 'activo'} onChange={(e) => handleInputChange('estado', e.target.value)} />
                Activo
              </label>
              <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${formData.estado === 'inactivo' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-pink-300/30'}`}>
                <input type="radio" name="estado" value="inactivo" checked={formData.estado === 'inactivo'} onChange={(e) => handleInputChange('estado', e.target.value)} />
                Inactivo
              </label>
            </div>
          </div>

          {/* Descripción ocupa todo el ancho */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 dark:text-pink-100 mb-2">Descripción</label>
            <textarea
              value={formData.descripcion || ''}
              onChange={(e) => handleInputChange('descripcion', e.target.value)}
              placeholder="Describe el color..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-pink-300/30 bg-white dark:bg-pink-900/30 text-gray-700 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-pink-900/20 px-6 py-4 flex items-center justify-end gap-3">
        <motion.button onClick={onCancel} className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          Cancelar
        </motion.button>
        <motion.button onClick={handleSubmit} className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <FaCheck />
          {isEditing ? 'Actualizar' : 'Crear'} Color
        </motion.button>
      </div>
    </div>
  );
};

export default ColorFormSimple;
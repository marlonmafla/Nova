import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaEdit, FaTrash, FaPalette, FaStar, FaTag } from 'react-icons/fa';
import { IColorModel } from '../models/IColorModel';

interface ColorCardProps {
  color: IColorModel;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const ColorCard: React.FC<ColorCardProps> = ({ color, onView, onEdit, onDelete }) => {
  const handleView = () => color.id && onView(color.id);
  const handleEdit = () => color.id && onEdit(color.id);
  const handleDelete = () => color.id && onDelete(color.id);

  const getSeasonIcon = (temporada?: string) => {
    switch (temporada) {
      case 'primavera': return '🌸';
      case 'verano': return '☀️';
      case 'otoño': return '🍂';
      case 'invierno': return '❄️';
      default: return '🌍';
    }
  };

  const getTypeColor = (tipo?: string) => {
    switch (tipo) {
      case 'basico': return 'from-slate-500 to-slate-600';
      case 'tendencia': return 'from-rose-500 to-pink-600';
      case 'clasico': return 'from-blue-500 to-indigo-600';
      case 'especial': return 'from-purple-500 to-violet-600';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200/60 dark:border-slate-700/60 overflow-hidden group relative"
    >
      {/* Header con muestra de color */}
      <div className="relative h-40 overflow-hidden">
        <div 
          className="w-full h-full transition-all duration-300 group-hover:scale-110"
          style={{ backgroundColor: color.valor_hex }}
        />
        
        {/* Overlay con información */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
          <div className="absolute top-4 right-4 flex gap-2">
            {color.es_popular && (
              <motion.div 
                className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white p-2 rounded-full shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <FaStar className="text-sm" />
              </motion.div>
            )}
            <div className={`bg-gradient-to-r ${getTypeColor(color.tipo_color)} text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm`}>
              {color.tipo_color || 'básico'}
            </div>
          </div>
          
          <div className="absolute bottom-4 left-4 text-white">
            <div className="flex items-center gap-3 bg-black/30 backdrop-blur-sm rounded-full px-3 py-2">
              <span className="text-xl">{getSeasonIcon(color.temporada)}</span>
              <span className="text-sm font-semibold capitalize">{color.temporada || 'todo año'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
              {color.nombre}
            </h3>
            {color.codigo_color && (
              <p className="text-sm text-slate-500 dark:text-slate-400 font-mono bg-slate-100 dark:bg-slate-700/50 px-2 py-1 rounded-lg inline-block">
                {color.codigo_color}
              </p>
            )}
          </div>
          
          <div className={`px-4 py-2 rounded-full text-xs font-bold text-white shadow-lg ${
            color.estado === 'activo' 
              ? 'bg-gradient-to-r from-emerald-500 to-green-600' 
              : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`}>
            {color.estado === 'activo' ? 'Activo' : 'Inactivo'}
          </div>
        </div>

        {/* Color Info */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-700/30 rounded-2xl">
            <div 
              className="w-8 h-8 rounded-full border-3 border-white shadow-lg ring-2 ring-slate-200 dark:ring-slate-600"
              style={{ backgroundColor: color.valor_hex }}
            />
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {color.valor_hex.toUpperCase()}
              </p>
              {color.valor_rgb && (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  RGB: {color.valor_rgb}
                </p>
              )}
            </div>
          </div>

          {color.descripcion && (
            <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
              {color.descripcion}
            </p>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-5 p-3 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700/30 dark:to-slate-600/30 rounded-2xl">
          <div className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl">
              <FaPalette className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <span>{color.productos_count || 0} productos</span>
          </div>
          
          {color.brillo && (
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
                <FaTag className="text-purple-600 dark:text-purple-400" />
              </div>
              <span className="capitalize">{color.brillo}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {color.tags && color.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {color.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-blue-100 dark:from-indigo-900/40 dark:to-blue-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-semibold rounded-full border border-indigo-200 dark:border-indigo-700"
              >
                {tag}
              </span>
            ))}
            {color.tags.length > 3 && (
              <span className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-600">
                +{color.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <motion.button
            onClick={handleView}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-2xl hover:from-indigo-600 hover:to-blue-700 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-indigo-500/30"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaEye className="text-sm" />
            Ver
          </motion.button>
          
          <motion.button
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl hover:from-amber-600 hover:to-orange-700 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-amber-500/30"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaEdit className="text-sm" />
            Editar
          </motion.button>
          
          <motion.button
            onClick={handleDelete}
            className="px-4 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-2xl hover:from-red-600 hover:to-rose-700 transition-all duration-300 shadow-lg hover:shadow-red-500/30"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaTrash className="text-sm" />
          </motion.button>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-indigo-500/5 group-hover:via-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-500 pointer-events-none rounded-3xl" />
      
      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-indigo-200 dark:group-hover:border-indigo-700/50 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
};

export default ColorCard;

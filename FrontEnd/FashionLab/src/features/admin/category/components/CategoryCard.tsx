import React from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaTrash, FaEye, FaBox, FaPalette } from 'react-icons/fa';
import { ICategoryModel } from '../models/ICategoryModel';

interface CategoryCardProps {
  category: ICategoryModel;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onView, onEdit, onDelete }) => {
  const getStatusColor = (estado: string) => {
    return estado === 'activo' 
      ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
      : 'bg-gradient-to-r from-red-400 to-rose-500';
  };

  const getStatusText = (estado: string) => {
    return estado === 'activo' ? 'Activo' : 'Inactivo';
  };

  return (
    <motion.div
      className="group relative bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-fuchsia-500/60 transition-all duration-500 overflow-hidden border border-gray-200/50 dark:border-purple-300/20"
      whileHover={{ scale: 1.02, rotateY: 2 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header con imagen o icono */}
      <div className="relative h-32 bg-gradient-to-br from-fuchsia-400 via-purple-500 to-indigo-600 overflow-hidden">
        {category.imagen ? (
          <img 
            src={category.imagen} 
            alt={category.nombre}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            {category.icono ? (
              <i className={`${category.icono} text-4xl text-white`}></i>
            ) : (
              <FaBox className="text-4xl text-white" />
            )}
          </div>
        )}
        
        {/* Color indicator */}
        {category.color_categoria && (
          <div 
            className="absolute top-3 left-3 w-6 h-6 rounded-full border-2 border-white shadow-lg"
            style={{ backgroundColor: category.color_categoria }}
          />
        )}

        {/* Status Badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(category.estado)} shadow-lg`}>
          {getStatusText(category.estado)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400 transition-colors">
            {category.nombre}
          </h3>
          
          {category.codigo_categoria && (
            <p className="text-sm text-gray-500 dark:text-purple-200/70 mb-2">
              Código: {category.codigo_categoria}
            </p>
          )}
          
          {category.descripcion && (
            <p className="text-gray-600 dark:text-purple-100/80 text-sm line-clamp-2">
              {category.descripcion}
            </p>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-purple-200/70">
            <FaBox className="text-fuchsia-500" />
            <span>{category.productos_count || 0} productos</span>
          </div>
          
          {category.subcategorias && category.subcategorias.length > 0 && (
            <div className="text-sm text-gray-500 dark:text-purple-200/70">
              {category.subcategorias.length} subcategorías
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <motion.button
            onClick={() => onView(category.id || '')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 text-sm font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEye />
            Ver
          </motion.button>
          
          <motion.button
            onClick={() => onEdit(category.id || '')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 text-sm font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEdit />
            Editar
          </motion.button>
          
          <motion.button
            onClick={() => onDelete(category.id || '')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-lg hover:from-red-600 hover:to-rose-600 transition-all duration-300 text-sm font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaTrash />
            Eliminar
          </motion.button>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  );
};

export default CategoryCard;

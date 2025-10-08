import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaTrash, FaEye, FaRuler } from 'react-icons/fa';
import { IGetSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/IGetSizesDTO';

interface SizeCardProps {
  size: IGetSizesDTO;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

// Imagen confiable basada en seed (evita bloqueos ORB)
const getSizeImage = (name?: string) => {
  const seed = encodeURIComponent((name || 'size').toLowerCase());
  // Picsum permite hotlinking y suele evitar bloqueos ORB
  return `https://picsum.photos/seed/${seed}-fashion/800/360`;
};

const SizeCard: React.FC<SizeCardProps> = ({ size, onView, onEdit, onDelete }) => {
  const [imageError, setImageError] = useState(false);
  const imgSrc = getSizeImage(size.name);

  return (
    <motion.div
      className="group relative bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-fuchsia-500/60 transition-all duration-500 overflow-hidden border border-gray-200/50 dark:border-purple-300/20"
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header con imagen */}
      <div className="relative h-32 bg-gradient-to-br from-fuchsia-400 via-purple-500 to-indigo-600 overflow-hidden">
        {!imageError ? (
          <img 
            src={imgSrc}
            alt={size.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <FaRuler className="text-4xl text-white" />
          </div>
        )}

        {/* Estado */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white ${size.state ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-red-400 to-rose-500'} shadow-lg`}>
          {size.state ? 'Activo' : 'Inactivo'}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400 transition-colors">
          {size.name}
        </h3>
        <p className="text-gray-600 dark:text-purple-100/80 text-sm line-clamp-2">
          {size.description || 'Sin descripción'}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <motion.button
            onClick={() => onView(String(size.id))}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 text-sm font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEye />
            Ver
          </motion.button>
          <motion.button
            onClick={() => onEdit(String(size.id))}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 text-sm font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEdit />
            Editar
          </motion.button>
          <motion.button
            onClick={() => onDelete(String(size.id))}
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

export default SizeCard;

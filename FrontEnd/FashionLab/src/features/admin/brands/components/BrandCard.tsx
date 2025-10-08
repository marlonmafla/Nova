import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaTags, 
  FaStar, 
  FaGlobe, 
  FaCrown, 
  FaShieldAlt, 
  FaGem, 
  FaTshirt, 
  FaShoePrints, 
  FaHeart,
  FaEnvelope, 
  FaPhone,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaTiktok,
  FaYoutube,
  FaCalendar,
  FaMapMarkerAlt,
  FaChartLine
} from 'react-icons/fa';
import { IBrandModel } from '../models/IBrandModel';

interface BrandCardProps {
  brand: IBrandModel;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const BrandCard: React.FC<BrandCardProps> = ({ brand, onView, onEdit, onDelete }) => {
  const getCategoryIcon = (categoria?: string) => {
    switch (categoria) {
      case 'ropa': return <FaTshirt />;
      case 'calzado': return <FaShoePrints />;
      case 'accesorios': return <FaGem />;
      case 'deportiva': return <FaChartLine />;
      case 'lujo': return <FaCrown />;
      default: return <FaTshirt />;
    }
  };

  const getSegmentColor = (segmento?: string) => {
    switch (segmento) {
      case 'lujo': return 'from-yellow-400 to-amber-500';
      case 'premium': return 'from-purple-500 to-indigo-600';
      case 'medio': return 'from-blue-500 to-cyan-500';
      case 'economico': return 'from-green-500 to-emerald-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'facebook': return <FaFacebook className="text-blue-600" />;
      case 'instagram': return <FaInstagram className="text-pink-600" />;
      case 'twitter': return <FaTwitter className="text-blue-400" />;
      case 'tiktok': return <FaTiktok className="text-black" />;
      case 'youtube': return <FaYoutube className="text-red-600" />;
      default: return null;
    }
  };

  const socialLinks = brand.redes_sociales ? Object.entries(brand.redes_sociales).filter(([_, url]) => url) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200/50 dark:border-purple-300/20 overflow-hidden"
    >
      {/* Header con logo y estado */}
      <div className="relative p-6 pb-4">
        {/* Estado y badges */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
            brand.estado === 'activo' 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' 
              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
          }`}>
            {brand.estado === 'activo' ? 'Activo' : 'Inactivo'}
          </span>
          
          {brand.es_premium && (
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 text-purple-700 dark:text-purple-300 flex items-center gap-1">
              <FaCrown className="text-xs" />
              Premium
            </span>
          )}
          
          {brand.es_exclusiva && (
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30 text-yellow-700 dark:text-yellow-300 flex items-center gap-1">
              <FaShieldAlt className="text-xs" />
              Exclusiva
            </span>
          )}
          
          {brand.es_popular && (
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 text-pink-700 dark:text-pink-300 flex items-center gap-1">
              <FaStar className="text-xs" />
              Popular
            </span>
          )}
        </div>

        {/* Logo y nombre */}
        <div className="flex items-start gap-4">
          <div className="relative">
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.nombre}
                className="w-16 h-16 rounded-xl object-cover border-2 border-gray-200 dark:border-purple-300/30"
              />
            ) : (
              <div 
                className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold"
                style={{ 
                  background: brand.color_primario || 
                    `linear-gradient(135deg, ${getSegmentColor(brand.segmento_mercado).replace('from-', '').replace(' to-', ', ').replace('-', '')})`
                }}
              >
                {brand.nombre.charAt(0).toUpperCase()}
              </div>
            )}
            
            {/* Indicador de categoría */}
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg">
              <div className="text-gray-600 dark:text-gray-300 text-xs">
                {getCategoryIcon(brand.categoria_principal)}
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 truncate">
              {brand.nombre}
            </h3>
            {brand.codigo_marca && (
              <p className="text-sm text-gray-500 dark:text-purple-300 mb-1">
                {brand.codigo_marca}
              </p>
            )}
            {brand.pais_origen && (
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-purple-200">
                <FaMapMarkerAlt className="text-xs" />
                {brand.pais_origen}
                {brand.año_fundacion && (
                  <>
                    <span className="mx-1">•</span>
                    <FaCalendar className="text-xs" />
                    {brand.año_fundacion}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Descripción */}
      {brand.descripcion && (
        <div className="px-6 pb-4">
          <p className="text-sm text-gray-600 dark:text-purple-200 line-clamp-2">
            {brand.descripcion}
          </p>
        </div>
      )}

      {/* Información adicional */}
      <div className="px-6 pb-4 space-y-3">
        {/* Segmento y categoría */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-purple-300">Segmento:</span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getSegmentColor(brand.segmento_mercado)} text-white`}>
              {brand.segmento_mercado?.charAt(0).toUpperCase() + brand.segmento_mercado?.slice(1) || 'N/A'}
            </span>
          </div>
          
          {brand.categoria_principal && (
            <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-purple-200">
              {getCategoryIcon(brand.categoria_principal)}
              <span className="capitalize">{brand.categoria_principal}</span>
            </div>
          )}
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-fuchsia-600">
              {brand.productos_count || 0}
            </div>
            <div className="text-xs text-gray-500 dark:text-purple-300">Productos</div>
          </div>
          
          {brand.descuento_maximo && (
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {brand.descuento_maximo}%
              </div>
              <div className="text-xs text-gray-500 dark:text-purple-300">Desc. Máx</div>
            </div>
          )}
        </div>

        {/* Contacto y redes sociales */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {brand.sitio_web && (
              <a
                href={brand.sitio_web}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-gray-600 dark:text-purple-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors"
              >
                <FaGlobe className="text-sm" />
              </a>
            )}
            {brand.email_contacto && (
              <a
                href={`mailto:${brand.email_contacto}`}
                className="p-1 text-gray-600 dark:text-purple-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors"
              >
                <FaEnvelope className="text-sm" />
              </a>
            )}
            {brand.telefono_contacto && (
              <a
                href={`tel:${brand.telefono_contacto}`}
                className="p-1 text-gray-600 dark:text-purple-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors"
              >
                <FaPhone className="text-sm" />
              </a>
            )}
          </div>

          {/* Redes sociales */}
          {socialLinks.length > 0 && (
            <div className="flex items-center gap-1">
              {socialLinks.slice(0, 3).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:scale-110 transition-transform"
                >
                  {getSocialIcon(platform)}
                </a>
              ))}
              {socialLinks.length > 3 && (
                <span className="text-xs text-gray-500 dark:text-purple-300 ml-1">
                  +{socialLinks.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Tags */}
        {brand.tags && brand.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {brand.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gradient-to-r from-fuchsia-100 to-purple-100 dark:from-fuchsia-900/30 dark:to-purple-900/30 text-fuchsia-700 dark:text-fuchsia-300 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {brand.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                +{brand.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-6 py-4 bg-gray-50/50 dark:bg-black/20 flex items-center justify-end gap-2">
        <motion.button
          onClick={() => onView(brand.id)}
          className="p-2 text-gray-600 dark:text-purple-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaEye />
        </motion.button>
        
        <motion.button
          onClick={() => onEdit(brand.id)}
          className="p-2 text-gray-600 dark:text-purple-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/30 rounded-lg transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaEdit />
        </motion.button>
        
        <motion.button
          onClick={() => onDelete(brand.id)}
          className="p-2 text-gray-600 dark:text-purple-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaTrash />
        </motion.button>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/0 to-purple-500/0 group-hover:from-fuchsia-500/5 group-hover:to-purple-500/5 transition-all duration-500 pointer-events-none rounded-2xl" />
    </motion.div>
  );
};

export default BrandCard;

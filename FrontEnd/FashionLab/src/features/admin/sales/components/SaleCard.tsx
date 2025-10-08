import { motion } from 'framer-motion';
import { 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaUser, 
  FaCalendarAlt, 
  FaCreditCard,
  FaShoppingBag,
  FaDollarSign,
  FaCheck,
  FaClock,
  FaTimes,
  FaUndo,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import { ISaleModel } from '../interfaces/ISaleModel';

interface SaleCardProps {
  sale: ISaleModel;
  onView: (sale: ISaleModel) => void;
  onEdit: (sale: ISaleModel) => void;
  onDelete: (id: string) => void;
}

const SaleCard: React.FC<SaleCardProps> = ({ sale, onView, onEdit, onDelete }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completada': return <FaCheck className="text-green-500" />;
      case 'pendiente': return <FaClock className="text-yellow-500" />;
      case 'cancelada': return <FaTimes className="text-red-500" />;
      case 'reembolsada': return <FaUndo className="text-blue-500" />;
      default: return <FaClock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completada': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'pendiente': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'cancelada': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'reembolsada': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'efectivo': return '💵';
      case 'tarjeta': return '💳';
      case 'transferencia': return '🏦';
      case 'paypal': return '🅿️';
      default: return '💰';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
      className="group relative bg-gradient-to-br from-white/90 to-gray-50/90 dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-fuchsia-500/20 transition-all duration-500 border border-gray-200/50 dark:border-purple-300/20"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white">
            <FaShoppingBag className="text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              #{sale.numero_venta}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-purple-200 mt-1">
              <FaCalendarAlt className="text-xs" />
              {new Date(sale.fecha_venta).toLocaleDateString('es-ES')}
            </div>
          </div>
        </div>
        
        {/* Status Badge */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(sale.estado)}`}>
          {getStatusIcon(sale.estado)}
          {sale.estado.charAt(0).toUpperCase() + sale.estado.slice(1)}
        </div>
      </div>

      {/* Customer Info */}
      <div className="mb-6 p-5 rounded-xl bg-gray-50/50 dark:bg-purple-900/20">
        <div className="flex items-center gap-3 mb-3">
          <FaUser className="text-fuchsia-500" />
          <span className="font-semibold text-gray-900 dark:text-white">
            {sale.cliente_nombre}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-purple-200">
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-xs" />
            {sale.cliente_email}
          </div>
          {sale.cliente_telefono && (
            <div className="flex items-center gap-2">
              <FaPhone className="text-xs" />
              {sale.cliente_telefono}
            </div>
          )}
        </div>
      </div>

      {/* Products Summary */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700 dark:text-purple-200">
            Productos ({sale.productos.length})
          </span>
          <span className="text-sm text-gray-600 dark:text-purple-300">
            {sale.productos.reduce((total, p) => total + p.cantidad, 0)} items
          </span>
        </div>
        
        {/* Product Images */}
        <div className="flex -space-x-2 mb-3">
          {sale.productos.slice(0, 4).map((producto, index) => (
            <div
              key={index}
              className="w-10 h-10 rounded-full border-2 border-white dark:border-purple-300 bg-gradient-to-r from-fuchsia-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold"
            >
              {producto.nombre.charAt(0)}
            </div>
          ))}
          {sale.productos.length > 4 && (
            <div className="w-10 h-10 rounded-full border-2 border-white dark:border-purple-300 bg-gray-400 flex items-center justify-center text-white text-xs font-bold">
              +{sale.productos.length - 4}
            </div>
          )}
        </div>
      </div>

      {/* Payment & Total */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaCreditCard className="text-fuchsia-500" />
            <span className="text-sm text-gray-600 dark:text-purple-200">
              {getPaymentMethodIcon(sale.metodo_pago)} {sale.metodo_pago.charAt(0).toUpperCase() + sale.metodo_pago.slice(1)}
            </span>
          </div>
          {sale.vendedor_nombre && (
            <span className="text-xs text-gray-500 dark:text-purple-300">
              Por: {sale.vendedor_nombre}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-purple-200">Total:</span>
          <div className="flex items-center gap-1">
            <FaDollarSign className="text-green-500 text-sm" />
            <span className="text-xl font-bold text-green-600 dark:text-green-400">
              {sale.total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200/50 dark:border-purple-300/20">
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onView(sale)}
            className="p-3 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
            title="Ver detalles"
          >
            <FaEye />
          </motion.button>
          
          {sale.estado === 'pendiente' && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onEdit(sale)}
              className="p-3 rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-900/50 transition-colors"
              title="Editar"
            >
              <FaEdit />
            </motion.button>
          )}
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(sale.id)}
            className="p-3 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors"
            title="Eliminar"
          >
            <FaTrash />
          </motion.button>
        </div>

        {/* Quick Stats */}
        <div className="text-xs text-gray-500 dark:text-purple-300">
          {new Date(sale.fecha_creacion).toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-fuchsia-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
};

export default SaleCard;

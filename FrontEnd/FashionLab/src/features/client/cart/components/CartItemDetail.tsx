import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaEye, FaTimes, FaHeart, FaStar, FaShippingFast, 
  FaTag, FaPalette, FaTshirt, FaRuler, FaInfoCircle 
} from 'react-icons/fa';
import { CartItem } from '@/shared/stores/cartStore';

interface CartItemDetailProps {
  item: CartItem;
  isOpen: boolean;
  onClose: () => void;
}

export const CartItemDetail: React.FC<CartItemDetailProps> = ({ item, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details');

  if (!isOpen) return null;

  const { product, size, color, quantity, precio_unitario } = item;
  const totalPrice = precio_unitario * quantity;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
              >
                <FaTimes className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <FaEye className="w-8 h-8" />
                <div>
                  <h2 className="text-2xl font-bold">{product.nombre}</h2>
                  <p className="text-purple-200">Detalles del producto en tu carrito</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row h-full">
              {/* Imagen del producto */}
              <div className="lg:w-1/2 p-6 bg-gray-50">
                <div className="aspect-square bg-white rounded-xl shadow-lg overflow-hidden">
                  {product.imagen_url ? (
                    <img
                      src={product.imagen_url}
                      alt={product.nombre}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                      <FaTshirt className="w-24 h-24 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Información de la variante seleccionada */}
                <div className="mt-6 space-y-4">
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <FaTag className="text-purple-600" />
                      Variante Seleccionada
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <FaPalette className="text-indigo-600" />
                        <div>
                          <p className="text-sm text-gray-600">Color</p>
                          <p className="font-medium">{color.nombre}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaRuler className="text-green-600" />
                        <div>
                          <p className="text-sm text-gray-600">Talla</p>
                          <p className="font-medium">{size.nombre}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <h3 className="font-semibold text-gray-800 mb-3">Resumen de Compra</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cantidad:</span>
                        <span className="font-medium">{quantity} unidades</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Precio unitario:</span>
                        <span className="font-medium">${precio_unitario.toLocaleString()}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-purple-600">${totalPrice.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Información detallada */}
              <div className="lg:w-1/2 p-6 overflow-y-auto">
                {/* Tabs */}
                <div className="flex border-b mb-6">
                  {[
                    { id: 'details', label: 'Detalles', icon: FaInfoCircle },
                    { id: 'specs', label: 'Especificaciones', icon: FaTshirt },
                    { id: 'reviews', label: 'Reseñas', icon: FaStar }
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id as any)}
                      className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
                        activeTab === id
                          ? 'text-purple-600 border-b-2 border-purple-600'
                          : 'text-gray-600 hover:text-purple-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  ))}
                </div>

                {/* Contenido de tabs */}
                <div className="space-y-6">
                  {activeTab === 'details' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">Descripción</h3>
                        <p className="text-gray-600 leading-relaxed">
                          {product.descripcion || 'Producto de alta calidad con excelente diseño y materiales premium. Perfecto para cualquier ocasión.'}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">Código del Producto</h3>
                        <p className="text-gray-600 font-mono bg-gray-100 px-3 py-1 rounded">
                          {product.codigo_producto}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-xl border border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <FaShippingFast className="text-green-600" />
                          <h3 className="font-semibold text-green-800">Información de Envío</h3>
                        </div>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Envío gratis en compras superiores a $50.000</li>
                          <li>• Entrega en 2-3 días hábiles</li>
                          <li>• Seguimiento en tiempo real</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'specs' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-4">
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-medium text-gray-800 mb-2">Material</h4>
                          <p className="text-gray-600">100% Algodón Premium</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-medium text-gray-800 mb-2">Cuidado</h4>
                          <p className="text-gray-600">Lavar a máquina en agua fría</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-medium text-gray-800 mb-2">Origen</h4>
                          <p className="text-gray-600">Fabricado en Colombia</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-medium text-gray-800 mb-2">Garantía</h4>
                          <p className="text-gray-600">30 días para cambios y devoluciones</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'reviews' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="text-center py-8">
                        <FaStar className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                          Calificación Promedio
                        </h3>
                        <div className="flex items-center justify-center gap-1 mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} className="w-5 h-5 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-gray-600">4.8 de 5 estrellas (124 reseñas)</p>
                      </div>

                      <div className="space-y-4">
                        {[
                          { name: 'María González', rating: 5, comment: 'Excelente calidad, muy cómodo y el color es tal como se ve en la imagen.' },
                          { name: 'Carlos Rodríguez', rating: 4, comment: 'Buen producto, llegó rápido y en perfectas condiciones.' },
                          { name: 'Ana López', rating: 5, comment: 'Me encanta! La talla es perfecta y el material es muy suave.' }
                        ].map((review, index) => (
                          <div key={index} className="bg-gray-50 p-4 rounded-xl">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <FaStar 
                                    key={star} 
                                    className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                                  />
                                ))}
                              </div>
                              <span className="font-medium text-gray-800">{review.name}</span>
                            </div>
                            <p className="text-gray-600 text-sm">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartItemDetail;
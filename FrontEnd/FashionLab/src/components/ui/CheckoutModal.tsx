import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ShoppingBag, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  CheckCircle, 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingCart,
  Truck,
  ArrowRight
} from 'lucide-react';
import { useCartStore } from '@/shared/stores/cartStore';
import { useSalesStore } from '@/shared/stores/salesStore';
import { toast } from 'react-toastify';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CustomerData {
  name: string;
  phone: string;
  email: string;
  address: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } = useCartStore();
  const { addSale } = useSalesStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Customer data state
  const [customerData, setCustomerData] = useState<CustomerData>({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  
  // Payment and order state
  const [paymentMethod, setPaymentMethod] = useState<'Efectivo' | 'Tarjeta' | 'Transferencia' | 'Credito'>('Efectivo');
  const [saleType, setSaleType] = useState<'Venta' | 'Pedido'>('Venta');
  const [observations, setObservations] = useState('');
  const [discount, setDiscount] = useState(0);

  // Cálculo mejorado del total con validación
  const totalAmount = React.useMemo(() => {
    return items.reduce((total, item) => {
      const precio = Number(item.precio_unitario) || 0;
      const cantidad = Number(item.quantity) || 0;
      return total + (precio * cantidad);
    }, 0);
  }, [items]);
  
  const finalAmount = Math.max(0, totalAmount - discount);

  // Reset modal state when opened
  useEffect(() => {
    if (isOpen) {
      console.log('🛒 CheckoutModal opened with items:', items);
      setCurrentStep(1);
      setShowSuccess(false);
      setIsProcessing(false);
      setFieldErrors({});
    }
  }, [isOpen, items]);

  // Validación temprana - no renderizar si no está abierto
  if (!isOpen) {
    console.log('🛒 CheckoutModal not rendering - isOpen:', isOpen);
    return null;
  }

  // Validar que hay items en el carrito
  if (items.length === 0) {
    console.log('⚠️ CheckoutModal: Carrito vacío');
  }

  const handleCustomerDataChange = (field: keyof CustomerData, value: string) => {
    setCustomerData(prev => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (fieldErrors[field]) {
      setFieldErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateCustomerData = (): boolean => {
    const errors: FieldErrors = {};
    
    if (!customerData.name.trim()) {
      errors.name = 'El nombre es requerido';
    }
    
    if (!customerData.phone.trim()) {
      errors.phone = 'El teléfono es requerido';
    }
    
    if (!customerData.email.trim()) {
      errors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(customerData.email)) {
      errors.email = 'El email no es válido';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (items.length === 0) {
        toast.error('El carrito está vacío');
        return;
      }
      setCurrentStep(2);
    }
  };

  const handleCheckout = async () => {
    // Para ventas rápidas (Venta + no Crédito), no exigir datos del cliente.
    // Solo exigirlos cuando sea "Pedido" o el método de pago sea Crédito.
    const mustValidateCustomer = saleType === 'Pedido' || paymentMethod === 'Credito';
    if (mustValidateCustomer && !validateCustomerData()) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    setIsProcessing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Registrar la venta en el CRUD de ventas
      const tipoVenta = paymentMethod === 'Credito' ? 'Credito' : 'Directa';
      const estado = tipoVenta === 'Credito' ? 'Credito' : 'Realizado';
      addSale({
        codigo_venta: Date.now(),
        id_cliente: 1,
        tipo_venta: tipoVenta,
        fecha_venta: new Date(),
        total: Number(Math.max(0, totalAmount - discount).toFixed(2)),
        estado,
      });

      setShowSuccess(true);
      clearCart();
      
      setTimeout(() => {
        onClose();
        setShowSuccess(false);
        setCurrentStep(1);
        setCustomerData({ name: '', phone: '', email: '', address: '' });
        setObservations('');
        setDiscount(0);
      }, 3000);
      
    } catch (error) {
      toast.error('Error al procesar la compra');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          key="checkout-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ 
            zIndex: 1000000, 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(4px)'
          }}
          onClick={onClose}
        >
          {/* Modal Container con diseño mejorado */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-3xl max-h-[80vh] overflow-hidden border border-white/20"
            style={{ 
              zIndex: 1000001, 
              position: 'relative',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '16px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
          {/* Header con gradiente */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 via-purple-600/80 to-pink-600/80 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <motion.h2 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl font-bold flex items-center gap-3"
                >
                  <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  Finalizar Compra
                </motion.h2>
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 rounded-xl transition-all duration-300 backdrop-blur-sm"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Progress Steps con animación */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center mt-6 space-x-4"
              >
                <div className="flex items-center">
                  <motion.div 
                    animate={{ 
                      scale: currentStep === 1 ? 1.1 : 1,
                      backgroundColor: currentStep >= 1 ? "#ffffff" : "rgba(255,255,255,0.3)"
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300"
                  >
                    <span className={currentStep >= 1 ? "text-purple-600" : "text-white"}>1</span>
                  </motion.div>
                  <span className="ml-2 text-sm font-medium">Revisar Carrito</span>
                </div>
                <motion.div 
                  animate={{ scaleX: currentStep >= 2 ? 1 : 0.3 }}
                  className="h-1 bg-white/30 rounded-full flex-1 origin-left"
                />
                <div className="flex items-center">
                  <motion.div 
                    animate={{ 
                      scale: currentStep === 2 ? 1.1 : 1,
                      backgroundColor: currentStep >= 2 ? "#ffffff" : "rgba(255,255,255,0.3)"
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300"
                  >
                    <span className={currentStep >= 2 ? "text-purple-600" : "text-white"}>2</span>
                  </motion.div>
                  <span className="ml-2 text-sm font-medium">Datos y Pago</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Content Area con scroll suave */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)] custom-scrollbar">
            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", damping: 15 }}
                    className="w-20 h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  >
                    <CheckCircle className="w-10 h-10 text-white" />
                  </motion.div>
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-bold text-gray-900 mb-2"
                  >
                    ¡Compra Exitosa!
                  </motion.h3>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-600"
                  >
                    Tu pedido ha sido procesado correctamente
                  </motion.p>
                </motion.div>
              ) : (
                <>
                  {/* Step 1: Cart Review con diseño mejorado */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="mb-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <ShoppingCart className="w-5 h-5 text-purple-600" />
                          Revisar Carrito
                        </h3>
                      </div>

                      {items.length === 0 ? (
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-center py-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300"
                        >
                          <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500 text-lg">Tu carrito está vacío</p>
                        </motion.div>
                      ) : (
                        <>
                          <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
                            {items.map((item, index) => (
                              <motion.div
                                key={`cart-review-${item.codigo_producto}-${item.codigo_talla}-${item.codigo_color}`}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative bg-gradient-to-r from-white to-gray-50 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-purple-200"
                              >
                                <div className="flex items-center space-x-3">
                                  {/* Imagen del producto más compacta */}
                                  <motion.div 
                                    whileHover={{ scale: 1.05 }}
                                    className="relative w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden flex-shrink-0 shadow-sm"
                                  >
                                    {item.imagen_url ? (
                                      <img
                                        src={item.imagen_url}
                                        alt={item.nombre_producto}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        onError={(e) => {
                                          console.log('Error loading image:', item.imagen_url);
                                          e.currentTarget.style.display = 'none';
                                        }}
                                      />
                                    ) : (
                                      <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                                        <ShoppingBag className="w-6 h-6 text-purple-400" />
                                      </div>
                                    )}
                                  </motion.div>

                                  {/* Información del producto más compacta */}
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-base font-semibold text-gray-900 truncate mb-1">
                                      {item.nombre_producto}
                                    </h4>
                                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                                      <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-medium">
                                        {item.codigo_talla}
                                      </span>
                                      <span className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded font-medium">
                                        {item.codigo_color}
                                      </span>
                                    </div>
                                    <p className="text-base font-bold text-purple-600">
                                      ${(Number(item.precio_unitario) || 0).toFixed(2)}
                                    </p>
                                  </div>

                                  {/* Controles de cantidad más compactos */}
                                  <div className="flex items-center bg-white rounded-lg shadow-sm border border-gray-200 p-0.5">
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.95 }}
                                      onClick={() => updateQuantity(item.codigo_producto, item.codigo_talla, item.codigo_color, Math.max(1, item.quantity - 1))}
                                      className="p-1.5 hover:bg-purple-50 rounded-md transition-colors duration-200 text-purple-600"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </motion.button>
                                    <span className="w-8 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.95 }}
                                      onClick={() => updateQuantity(item.codigo_producto, item.codigo_talla, item.codigo_color, item.quantity + 1)}
                                      className="p-1.5 hover:bg-purple-50 rounded-md transition-colors duration-200 text-purple-600"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </motion.button>
                                  </div>

                                  {/* Subtotal y eliminar más compactos */}
                                  <div className="flex flex-col items-end space-y-1">
                                    <span className="text-base font-bold text-green-600">
                                      ${((Number(item.precio_unitario) || 0) * item.quantity).toFixed(2)}
                                    </span>
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.95 }}
                                      onClick={() => removeItem(item.codigo_producto, item.codigo_talla, item.codigo_color)}
                                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-all duration-200"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </motion.button>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>

                          {/* Total con diseño espectacular */}
                          <motion.div 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-6 p-6 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl shadow-xl text-white relative overflow-hidden"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 via-pink-600/90 to-red-600/90 backdrop-blur-sm"></div>
                            <div className="relative z-10 flex justify-between items-center">
                              <span className="text-2xl font-bold">Total:</span>
                              <motion.span 
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-3xl font-black"
                              >
                                ${totalAmount.toFixed(2)}
                              </motion.span>
                            </div>
                          </motion.div>

                          {/* Botones de acción */}
                          <div className="mt-6 space-y-3">
                            {/* Botón Seleccionar más productos */}
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={onClose}
                              className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold text-base shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 border border-gray-300 hover:border-gray-400"
                            >
                              <ShoppingBag className="w-5 h-5" />
                              Seleccionar más productos
                            </motion.button>

                            {/* Botón continuar mejorado */}
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={handleNextStep}
                              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                            >
                              Continuar
                              <ArrowRight className="w-5 h-5" />
                            </motion.button>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {/* Step 2: Customer Data and Payment */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Customer Data */}
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100"
                        >
                          <div className="flex items-center space-x-3 mb-6">
                            <div className="p-2 bg-blue-100 rounded-xl">
                              <User className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">Información del Cliente</h3>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nombre Completo *
                              </label>
                              <input
                                type="text"
                                value={customerData.name}
                                onChange={(e) => handleCustomerDataChange('name', e.target.value)}
                                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                                  fieldErrors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                }`}
                                placeholder="Ingresa tu nombre completo"
                              />
                              {fieldErrors.name && (
                                <p className="mt-1 text-sm text-red-600">{fieldErrors.name}</p>
                              )}
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Teléfono *
                              </label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                  type="tel"
                                  value={customerData.phone}
                                  onChange={(e) => handleCustomerDataChange('phone', e.target.value)}
                                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                                    fieldErrors.phone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                  }`}
                                  placeholder="Número de teléfono"
                                />
                              </div>
                              {fieldErrors.phone && (
                                <p className="mt-1 text-sm text-red-600">{fieldErrors.phone}</p>
                              )}
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email *
                              </label>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                  type="email"
                                  value={customerData.email}
                                  onChange={(e) => handleCustomerDataChange('email', e.target.value)}
                                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                                    fieldErrors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                  }`}
                                  placeholder="correo@ejemplo.com"
                                />
                              </div>
                              {fieldErrors.email && (
                                <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
                              )}
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Dirección de Entrega
                              </label>
                              <div className="relative">
                                <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                <textarea
                                  value={customerData.address}
                                  onChange={(e) => handleCustomerDataChange('address', e.target.value)}
                                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all duration-200"
                                  rows={3}
                                  placeholder="Dirección completa para la entrega (opcional)"
                                />
                              </div>
                            </div>
                          </div>
                        </motion.div>

                        {/* Payment Methods and Order Summary */}
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="space-y-6"
                        >
                          {/* Payment Methods */}
                          <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                              <div className="p-2 bg-green-100 rounded-xl">
                                <CreditCard className="w-6 h-6 text-green-600" />
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900">Método de Pago</h3>
                            </div>

                            <div className="space-y-3">
                              {['Efectivo', 'Tarjeta', 'Transferencia', 'Credito'].map((method) => (
                                <motion.label 
                                  key={method} 
                                  whileHover={{ scale: 1.02 }}
                                  className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-purple-50 hover:border-purple-200 transition-all duration-200"
                                >
                                  <input
                                    type="radio"
                                    name="paymentMethod"
                                    value={method}
                                    checked={paymentMethod === method}
                                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                                    className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                                  />
                                  <span className="ml-3 text-gray-900 font-medium">{method}</span>
                                </motion.label>
                              ))}
                            </div>

                            <div className="mt-6">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tipo de Venta
                              </label>
                              <select
                                value={saleType}
                                onChange={(e) => setSaleType(e.target.value as 'Venta' | 'Pedido')}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                              >
                                <option value="Venta">Venta</option>
                                <option value="Pedido">Pedido</option>
                              </select>
                            </div>

                            <div className="mt-6">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Observaciones
                              </label>
                              <textarea
                                value={observations}
                                onChange={(e) => setObservations(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all duration-200"
                                rows={3}
                                placeholder="Observaciones adicionales (opcional)"
                              />
                            </div>
                          </div>

                          {/* Order Summary */}
                          <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                              <div className="p-2 bg-orange-100 rounded-xl">
                                <Truck className="w-6 h-6 text-orange-600" />
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900">Resumen del Pedido</h3>
                            </div>

                            <div className="space-y-4 max-h-60 overflow-y-auto custom-scrollbar">
                              {items.map((item, index) => (
                                <div key={`order-summary-${item.codigo_producto}-${item.codigo_talla}-${item.codigo_color}`} className="flex items-center space-x-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                                    {item.imagen_url ? (
                                      <img
                                        src={item.imagen_url}
                                        alt={item.nombre_producto}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                                        <ShoppingBag className="w-4 h-4 text-purple-400" />
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-medium text-gray-900 truncate">
                                      {item.nombre_producto}
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                      {item.codigo_talla} | {item.codigo_color} | x{item.quantity}
                                    </p>
                                  </div>
                                  
                                  <div className="text-right">
                                    <p className="text-sm font-semibold text-gray-900">
                                      ${(item.precio_unitario * item.quantity).toFixed(2)}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="border-t border-gray-200 mt-4 pt-4">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600">Subtotal:</span>
                                <span className="font-medium text-gray-900">${totalAmount.toFixed(2)}</span>
                              </div>
                              {discount > 0 && (
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-gray-600">Descuento:</span>
                                  <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
                                </div>
                              )}
                              <div className="flex justify-between items-center text-lg font-bold">
                                <span className="text-gray-900">Total:</span>
                                <span className="text-purple-600">${finalAmount.toFixed(2)}</span>
                              </div>
                            </div>

                            <div className="mt-4">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Descuento
                              </label>
                              <input
                                type="number"
                                value={discount}
                                onChange={(e) => setDiscount(Number(e.target.value))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                placeholder="0"
                                min="0"
                                max={totalAmount}
                              />
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex justify-between pt-6 border-t border-gray-200">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setCurrentStep(1)}
                          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium"
                        >
                          Volver
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleCheckout}
                          disabled={isProcessing}
                          className="px-8 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white rounded-xl hover:shadow-xl transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                        >
                          {isProcessing ? 'Procesando...' : 'Finalizar Compra'}
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>
          </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export { CheckoutModal };
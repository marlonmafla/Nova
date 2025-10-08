import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaArrowLeft, FaTrash, FaPlus, FaMinus, FaShoppingBag, 
  FaCreditCard, FaTag, FaHeart, FaEye, FaShippingFast,
  FaLock, FaGift, FaPalette, FaTshirt, FaCrown, FaEdit,
  FaCheck, FaTimes, FaStar, FaMoneyBillWave, FaUniversity
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import { useCartStore } from '../../../../shared/stores/cartStore';
import { CartItemDetail } from '../components/CartItemDetail';

const CartPage = () => {
  const navigate = useNavigate();
  const { 
    items, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getTotalPrice, 
    getTotalItems,
    applyCoupon,
    removeCoupon,
    getFinalPrice,
    getDiscount,
    coupon,
    validateStock
  } = useCartStore();
  
  const [couponCode, setCouponCode] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [couponError, setCouponError] = useState('');
  const [selectedItemForDetail, setSelectedItemForDetail] = useState(null);
  const [showItemDetail, setShowItemDetail] = useState(false);
  
  // Datos del cliente para checkout
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    document: '',
    documentType: 'cedula'
  });
  const [customerErrors, setCustomerErrors] = useState({});
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError('Por favor ingresa un código de cupón');
      return;
    }

    // Validación de longitud del código
    if (couponCode.trim().length < 3) {
      setCouponError('El código debe tener al menos 3 caracteres');
      return;
    }

    const success = await applyCoupon(couponCode.trim());
    
    if (success) {
      toast.success(`¡Cupón aplicado! ${coupon?.descripcion}`);
      setCouponCode('');
      setCouponError('');
    } else {
      const totalPrice = getTotalPrice();
      if (couponCode.toLowerCase() === 'descuento10' && totalPrice < 50000) {
        setCouponError('Monto mínimo $50.000 para este cupón');
      } else if (couponCode.toLowerCase() === 'descuento20' && totalPrice < 100000) {
        setCouponError('Monto mínimo $100.000 para este cupón');
      } else if (couponCode.toLowerCase() === 'fijo5000' && totalPrice < 30000) {
        setCouponError('Monto mínimo $30.000 para este cupón');
      } else if (couponCode.toLowerCase() === 'bienvenido' && totalPrice < 25000) {
        setCouponError('Monto mínimo $25.000 para este cupón');
      } else {
        setCouponError('Código de cupón inválido');
      }
      toast.error('No se pudo aplicar el cupón');
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponCode('');
    setCouponError('');
    toast.success('Cupón removido');
  };

  const handleQuantityChange = (itemKey: string, action: 'increase' | 'decrease' | number) => {
    const [codigo_producto, codigo_talla, codigo_color] = itemKey.split('-');
    const currentItem = items.find(item => 
      item.product.codigo_producto === codigo_producto &&
      item.size.codigo_talla === codigo_talla &&
      item.color.codigo_color === codigo_color
    );
    
    if (!currentItem) return;
    
    let newQuantity = currentItem.quantity;
    
    if (action === 'increase') {
      newQuantity += 1;
    } else if (action === 'decrease') {
      newQuantity = Math.max(1, newQuantity - 1);
    } else if (typeof action === 'number') {
      newQuantity = Math.max(1, action);
    }
    
    // Validación básica de cantidad máxima
    if (newQuantity > 99) {
      toast.error('Cantidad máxima permitida: 99 unidades');
      return;
    }
    
    updateQuantity(codigo_producto, codigo_talla, codigo_color, newQuantity);
    toast.success('Cantidad actualizada');
  };

  const handleRemoveItem = (itemKey: string) => {
    const [codigo_producto, codigo_talla, codigo_color] = itemKey.split('-');
    removeItem(codigo_producto, codigo_talla, codigo_color);
    toast.success('Producto eliminado del carrito');
  };

  const subtotal = getTotalPrice();
  const discountAmount = getDiscount();
  const shipping = subtotal > 100000 ? 0 : 15000; // Envío gratis para compras mayores a $100.000
  const total = getFinalPrice() + shipping;

  const validateCustomerData = () => {
    const errors = {};
    
    if (!customerData.name.trim()) {
      errors.name = 'El nombre es requerido';
    } else if (customerData.name.trim().length < 2) {
      errors.name = 'El nombre debe tener al menos 2 caracteres';
    }
    
    if (!customerData.email.trim()) {
      errors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(customerData.email)) {
      errors.email = 'Email inválido';
    }
    
    if (!customerData.phone.trim()) {
      errors.phone = 'El teléfono es requerido';
    } else if (!/^\d{10}$/.test(customerData.phone.replace(/\s/g, ''))) {
      errors.phone = 'El teléfono debe tener 10 dígitos';
    }
    
    if (!customerData.address.trim()) {
      errors.address = 'La dirección es requerida';
    } else if (customerData.address.trim().length < 10) {
      errors.address = 'La dirección debe ser más específica (mínimo 10 caracteres)';
    }
    
    if (!customerData.city.trim()) {
      errors.city = 'La ciudad es requerida';
    }
    
    if (!customerData.document.trim()) {
      errors.document = 'El documento es requerido';
    }
    
    if (customerData.postalCode && !/^\d{6}$/.test(customerData.postalCode)) {
      errors.postalCode = 'El código postal debe tener 6 dígitos';
    }
    
    setCustomerErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Tu carrito está vacío');
      return;
    }
    setShowCheckout(true);
    setCheckoutStep(1);
  };

  const handleNextStep = async () => {
    if (checkoutStep === 1) {
      if (validateCustomerData()) {
        // Validar stock antes de continuar
        const stockValidation = await validateStock();
        if (!stockValidation.isValid) {
          toast.error('Hay problemas con el stock de algunos productos');
          stockValidation.errors.forEach(error => {
            toast.error(error, { duration: 5000 });
          });
          return;
        }
        setCheckoutStep(2);
      } else {
        toast.error('Por favor completa todos los campos requeridos');
      }
    } else if (checkoutStep === 2) {
      if (!selectedPaymentMethod) {
        toast.error('Por favor selecciona un método de pago');
        return;
      }
      setCheckoutStep(3);
    }
  };

  const handlePrevStep = () => {
    if (checkoutStep > 1) {
      setCheckoutStep(checkoutStep - 1);
    }
  };

  const processPayment = () => {
    // Simular procesamiento de pago
    toast.loading('Procesando pago...', { duration: 2000 });
    setTimeout(() => {
      toast.success('¡Pago procesado exitosamente!');
      clearCart();
      setShowCheckout(false);
      navigate('/');
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <Toaster position="top-right" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <FaShoppingBag className="text-6xl text-purple-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-300 mb-8">¡Descubre nuestros increíbles productos!</p>
          <motion.button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continuar Comprando
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Toaster position="top-right" />
      
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <motion.button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-white hover:text-purple-400 transition-colors"
              whileHover={{ x: -5 }}
            >
              <FaArrowLeft />
              <span>Continuar Comprando</span>
            </motion.button>
            
            <h1 className="text-3xl font-bold text-white">Mi Carrito</h1>
            
            <div className="flex items-center gap-2 text-purple-400">
              <FaShoppingBag />
              <span>{getTotalItems()} productos</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {items.map((item, index) => {
                const itemKey = `${item.product.codigo_producto}-${item.size.codigo_talla}-${item.color.codigo_color}`;
                return (
                <motion.div
                  key={itemKey}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                >
                  <div className="flex gap-6">
                    {/* Imagen del producto */}
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-xl overflow-hidden bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30">
                        <img
                          src={item.product.imagen_url || '/placeholder-image.jpg'}
                          alt={item.product.nombre}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.src = '/placeholder-image.jpg';
                          }}
                        />
                      </div>
                      <motion.button
                        onClick={() => handleRemoveItem(`${item.product.codigo_producto}-${item.size.codigo_talla}-${item.color.codigo_color}`)}
                        className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white p-2 rounded-full hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaTrash className="text-sm" />
                      </motion.button>
                      
                      {/* Botón de ver detalles */}
                      <motion.button
                        onClick={() => {
                          setSelectedItemForDetail(item);
                          setShowItemDetail(true);
                        }}
                        className="absolute -top-2 -left-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-2 rounded-full hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Ver detalles del producto"
                      >
                        <FaEye className="text-sm" />
                      </motion.button>
                    </div>

                    {/* Detalles del producto */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-2">{item.product.nombre}</h3>
                          <p className="text-gray-300 text-sm mb-3">Código: {item.product.codigo_producto}</p>
                          
                          {/* Opciones del producto */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="bg-purple-600/30 text-purple-200 px-3 py-1 rounded-full text-sm border border-purple-500/50">
                          Color: {item.color.nombre}
                        </span>
                        <span className="bg-pink-600/30 text-pink-200 px-3 py-1 rounded-full text-sm border border-pink-500/50">
                          Talla: {item.size.nombre}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg p-3 border border-purple-500/30">
                        <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                          ${item.precio_unitario.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-400">por unidad</p>
                      </div>
                    </div>
                  </div>

                  {/* Controles */}
                  <div className="flex items-center justify-between">
                        {/* Cantidad */}
                        <div className="flex items-center gap-3">
                          <span className="text-gray-300 text-sm font-medium">Cantidad:</span>
                          <div className="flex items-center bg-purple-900/50 rounded-lg border border-purple-500/30 overflow-hidden">
                            <motion.button
                              onClick={() => handleQuantityChange(`${item.product.codigo_producto}-${item.size.codigo_talla}-${item.color.codigo_color}`, 'decrease')}
                              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 transition-all duration-300 disabled:opacity-50"
                              disabled={item.quantity <= 1}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <FaMinus className="text-sm" />
                            </motion.button>
                            <span className="px-6 py-2 text-white font-bold bg-purple-800/50 min-w-[60px] text-center">
                              {item.quantity}
                            </span>
                            <motion.button
                              onClick={() => handleQuantityChange(`${item.product.codigo_producto}-${item.size.codigo_talla}-${item.color.codigo_color}`, 'increase')}
                              className="px-4 py-2 bg-gradient-to-r from-pink-600 to-pink-700 text-white hover:from-pink-700 hover:to-pink-800 transition-all duration-300"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <FaPlus className="text-sm" />
                            </motion.button>
                          </div>
                        </div>

                        {/* Total del producto */}
                        <div className="flex items-center">
                          <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg p-3 border border-green-500/30">
                            <div className="text-sm text-gray-300 mb-1">Total:</div>
                            <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                              ${(item.precio_unitario * item.quantity).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Subtotal del producto */}
                      <div className="mt-6 pt-4 border-t border-gradient-to-r from-purple-500/20 to-pink-500/20">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300 font-medium">Subtotal del producto:</span>
                          <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-lg px-4 py-2 border border-purple-500/40">
                            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                              ${(item.precio_unitario * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
              })}
            </AnimatePresence>
          </div>

          {/* Resumen del pedido */}
          <div className="space-y-6">
            {/* Cupón de descuento */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FaTag className="text-purple-400" />
                Cupón de Descuento
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Código de cupón"
                  className="flex-1 bg-purple-900/50 text-white rounded-lg px-4 py-2 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                />
                <motion.button
                  onClick={handleApplyCoupon}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Aplicar
                </motion.button>
              </div>
              
              {/* Mostrar cupón aplicado */}
              {coupon && (
                <div className="mt-3 flex items-center justify-between bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <FaTag className="text-green-400" />
                    <span className="text-green-400 font-medium">{coupon.codigo}</span>
                    <span className="text-green-300 text-sm">- {coupon.descripcion}</span>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <FaTimes />
                  </button>
                </div>
              )}
              
              {/* Error de cupón */}
              {couponError && (
                <div className="mt-3 text-red-400 text-sm">
                  {couponError}
                </div>
              )}
              
              <div className="mt-3 text-sm text-gray-400">
                Cupones disponibles: DESCUENTO10, DESCUENTO20, FIJO5000, BIENVENIDO
              </div>
            </motion.div>

            {/* Resumen de precios */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20"
            >
              <h3 className="text-xl font-bold text-white mb-4">Resumen del Pedido</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal ({getTotalItems()} productos)</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Descuento {coupon ? `(${coupon.codigo})` : ''}</span>
                    <span>-${discountAmount.toLocaleString()}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-300">
                  <span className="flex items-center gap-2">
                    <FaShippingFast />
                    Envío
                  </span>
                  <span>{shipping === 0 ? 'GRATIS' : `$${shipping.toLocaleString()}`}</span>
                </div>
                
                <div className="border-t border-purple-500/20 pt-3">
                  <div className="flex justify-between text-xl font-bold text-white">
                    <span>Total</span>
                    <span className="text-purple-400">${total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <motion.button
                onClick={handleCheckout}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaCreditCard />
                Proceder al Pago
              </motion.button>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-400">
                <FaLock />
                <span>Pago 100% seguro</span>
              </div>
            </motion.div>

            {/* Beneficios */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FaGift className="text-purple-400" />
                Beneficios
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-300">
                  <FaShippingFast className="text-purple-400" />
                  <span>Envío gratis en compras +$100</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <FaLock className="text-purple-400" />
                  <span>Pago seguro garantizado</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <FaHeart className="text-purple-400" />
                  <span>30 días para devoluciones</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <FaStar className="text-purple-400" />
                  <span>Productos de calidad premium</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal de Checkout */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-2xl p-8 max-w-md w-full border border-purple-500/20"
            >
              <div className="text-center mb-6">
                <div className="flex items-center justify-center mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${checkoutStep >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-600 text-gray-300'}`}>1</div>
                  <div className={`w-16 h-1 ${checkoutStep >= 2 ? 'bg-purple-600' : 'bg-gray-600'}`}></div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${checkoutStep >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-600 text-gray-300'}`}>2</div>
                  <div className={`w-16 h-1 ${checkoutStep >= 3 ? 'bg-purple-600' : 'bg-gray-600'}`}></div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${checkoutStep >= 3 ? 'bg-purple-600 text-white' : 'bg-gray-600 text-gray-300'}`}>3</div>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {checkoutStep === 1 && 'Datos de Entrega'}
                  {checkoutStep === 2 && 'Método de Pago'}
                  {checkoutStep === 3 && 'Confirmación'}
                </h2>
                <p className="text-gray-300">Total: ${total.toLocaleString()}</p>
              </div>

              {/* Contenido del paso actual */}
              {checkoutStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <select
                        value={customerData.documentType}
                        onChange={(e) => setCustomerData({...customerData, documentType: e.target.value})}
                        className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                      >
                        <option value="cedula">Cédula</option>
                        <option value="pasaporte">Pasaporte</option>
                        <option value="nit">NIT</option>
                      </select>
                      {customerErrors.documentType && <p className="text-red-400 text-sm mt-1">{customerErrors.documentType}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Número de documento"
                        value={customerData.document}
                        onChange={(e) => setCustomerData({...customerData, document: e.target.value})}
                        className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                      />
                      {customerErrors.document && <p className="text-red-400 text-sm mt-1">{customerErrors.document}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <input
                      type="text"
                      placeholder="Nombre completo"
                      value={customerData.name}
                      onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                      className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                    />
                    {customerErrors.name && <p className="text-red-400 text-sm mt-1">{customerErrors.name}</p>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        type="email"
                        placeholder="Email"
                        value={customerData.email}
                        onChange={(e) => setCustomerData({...customerData, email: e.target.value})}
                        className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                      />
                      {customerErrors.email && <p className="text-red-400 text-sm mt-1">{customerErrors.email}</p>}
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Teléfono"
                        value={customerData.phone}
                        onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
                        className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                      />
                      {customerErrors.phone && <p className="text-red-400 text-sm mt-1">{customerErrors.phone}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <input
                      type="text"
                      placeholder="Dirección completa"
                      value={customerData.address}
                      onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                      className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                    />
                    {customerErrors.address && <p className="text-red-400 text-sm mt-1">{customerErrors.address}</p>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Ciudad"
                        value={customerData.city}
                        onChange={(e) => setCustomerData({...customerData, city: e.target.value})}
                        className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                      />
                      {customerErrors.city && <p className="text-red-400 text-sm mt-1">{customerErrors.city}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Código postal (opcional)"
                        value={customerData.postalCode}
                        onChange={(e) => setCustomerData({...customerData, postalCode: e.target.value})}
                        className="w-full bg-purple-900/50 text-white rounded-lg px-4 py-3 border border-purple-500/30 focus:border-purple-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4">Selecciona tu método de pago</h3>
                  <div className="space-y-3">
                    <div 
                      onClick={() => setSelectedPaymentMethod('card')}
                      className={`bg-purple-900/30 border rounded-lg p-4 cursor-pointer hover:border-purple-400 transition-colors ${
                        selectedPaymentMethod === 'card' ? 'border-purple-400 bg-purple-900/50' : 'border-purple-500/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <FaCreditCard className="text-purple-400 text-xl" />
                        <div>
                          <p className="text-white font-medium">Tarjeta de Crédito/Débito</p>
                          <p className="text-gray-400 text-sm">Visa, Mastercard, American Express</p>
                        </div>
                        {selectedPaymentMethod === 'card' && (
                          <FaCheck className="text-green-400 ml-auto" />
                        )}
                      </div>
                    </div>
                    <div 
                      onClick={() => setSelectedPaymentMethod('cash')}
                      className={`bg-purple-900/30 border rounded-lg p-4 cursor-pointer hover:border-purple-400 transition-colors ${
                        selectedPaymentMethod === 'cash' ? 'border-purple-400 bg-purple-900/50' : 'border-purple-500/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <FaMoneyBillWave className="text-green-400 text-xl" />
                        <div>
                          <p className="text-white font-medium">Pago en Efectivo</p>
                          <p className="text-gray-400 text-sm">Pago contra entrega</p>
                        </div>
                        {selectedPaymentMethod === 'cash' && (
                          <FaCheck className="text-green-400 ml-auto" />
                        )}
                      </div>
                    </div>
                    <div 
                      onClick={() => setSelectedPaymentMethod('transfer')}
                      className={`bg-purple-900/30 border rounded-lg p-4 cursor-pointer hover:border-purple-400 transition-colors ${
                        selectedPaymentMethod === 'transfer' ? 'border-purple-400 bg-purple-900/50' : 'border-purple-500/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <FaUniversity className="text-blue-400 text-xl" />
                        <div>
                          <p className="text-white font-medium">Transferencia Bancaria</p>
                          <p className="text-gray-400 text-sm">PSE, Nequi, Daviplata</p>
                        </div>
                        {selectedPaymentMethod === 'transfer' && (
                          <FaCheck className="text-green-400 ml-auto" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4">Confirma tu pedido</h3>
                  <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-300">Cliente:</span>
                        <span className="text-white">{customerData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Email:</span>
                        <span className="text-white">{customerData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Teléfono:</span>
                        <span className="text-white">{customerData.phone}</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="text-gray-300">Dirección:</span>
                         <span className="text-white">{customerData.address}, {customerData.city}</span>
                       </div>
                       <div className="flex justify-between">
                         <span className="text-gray-300">Método de pago:</span>
                         <span className="text-white">
                           {selectedPaymentMethod === 'card' && 'Tarjeta de Crédito/Débito'}
                           {selectedPaymentMethod === 'cash' && 'Pago en Efectivo'}
                           {selectedPaymentMethod === 'transfer' && 'Transferencia Bancaria'}
                         </span>
                       </div>
                      <div className="border-t border-purple-500/20 pt-2 mt-2">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Subtotal:</span>
                          <span className="text-white">${subtotal.toLocaleString()}</span>
                        </div>
                        {discountAmount > 0 && (
                          <div className="flex justify-between text-green-400">
                            <span>Descuento:</span>
                            <span>-${discountAmount.toLocaleString()}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-gray-300">Envío:</span>
                          <span className="text-white">{shipping === 0 ? 'GRATIS' : `$${shipping.toLocaleString()}`}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-purple-400 border-t border-purple-500/20 pt-2 mt-2">
                          <span>Total:</span>
                          <span>${total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 mt-8">
                {checkoutStep > 1 && (
                  <motion.button
                    onClick={handlePrevStep}
                    className="flex-1 bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Anterior
                  </motion.button>
                )}
                
                <motion.button
                  onClick={() => setShowCheckout(false)}
                  className={`${checkoutStep === 1 ? 'flex-1' : 'flex-1'} bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancelar
                </motion.button>
                
                <motion.button
                  onClick={checkoutStep === 3 ? processPayment : handleNextStep}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {checkoutStep === 1 && 'Continuar'}
                  {checkoutStep === 2 && 'Revisar Pedido'}
                  {checkoutStep === 3 && 'Confirmar Pago'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de detalles del producto */}
      <CartItemDetail
        item={selectedItemForDetail}
        isOpen={showItemDetail}
        onClose={() => {
          setShowItemDetail(false);
          setSelectedItemForDetail(null);
        }}
      />
    </div>
  );
};

export default CartPage;

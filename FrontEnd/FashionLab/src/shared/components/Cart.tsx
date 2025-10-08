import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaPlus, FaMinus, FaShoppingBag, FaTrash, FaCreditCard, FaGift, FaPercent, FaHeart, FaCheck } from 'react-icons/fa';
import { useCartStore } from '../stores/cartStore';
import { useState, useEffect } from 'react';

const Cart = () => {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    updateQuantity, 
    removeItem, 
    getTotalPrice,
    completePurchase 
  } = useCartStore();
  
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Cupones disponibles
  const coupons = {
    'NOVA20': 20,
    'FIRST10': 10,
    'WELCOME15': 15
  };

  const applyCoupon = () => {
    if (coupons[couponCode.toUpperCase()]) {
      setDiscount(coupons[couponCode.toUpperCase()]);
      showToast(`¡Cupón aplicado! ${coupons[couponCode.toUpperCase()]}% de descuento`, 'success');
    } else {
      showToast('Cupón inválido', 'error');
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 left-1/2 transform -translate-x-1/2 ${
      type === 'success' 
        ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
        : 'bg-gradient-to-r from-red-500 to-pink-600'
    } text-white px-6 py-3 rounded-lg shadow-lg z-[60] transition-all duration-300`;
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        ${type === 'success' 
          ? '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>'
          : '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>'
        }
        <span>${message}</span>
      </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.transform = 'translate(-50%, -100%)';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  const handleCheckout = () => {
    if (customerData.name && customerData.email && customerData.phone) {
      completePurchase(customerData);
      setShowSuccess(true);
      
      setTimeout(() => {
        setShowCheckout(false);
        setShowSuccess(false);
        setCustomerData({ name: '', email: '', phone: '', address: '' });
        setCouponCode('');
        setDiscount(0);
        toggleCart();
      }, 3000);
    }
  };

  const subtotal = getTotalPrice();
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={toggleCart}
          />
          
          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-white dark:bg-gradient-to-b dark:from-[#1f1c2c] dark:to-[#928DAB] shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-purple-300/20 bg-gradient-to-r from-fuchsia-50 to-purple-50 dark:from-purple-900/30 dark:to-fuchsia-900/30">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-fuchsia-500 to-purple-600 rounded-full">
                  <FaShoppingBag className="text-xl text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Mi Carrito
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-purple-200">
                    {items.length} {items.length === 1 ? 'producto' : 'productos'}
                  </p>
                </div>
              </div>
              <button
                onClick={toggleCart}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-purple-500/20 transition-colors"
              >
                <FaTimes className="text-xl text-gray-600 dark:text-purple-200" />
              </button>
            </div>

            {/* Cart Content */}
            <div className="flex flex-col h-full">
              {items.length === 0 ? (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <FaShoppingBag className="text-8xl text-gray-300 dark:text-purple-300/50 mx-auto mb-6" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-700 dark:text-purple-200 mb-2">
                      Tu carrito está vacío
                    </h3>
                    <p className="text-gray-500 dark:text-purple-300 mb-6">
                      ¡Agrega algunos productos increíbles!
                    </p>
                    <button
                      onClick={toggleCart}
                      className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-semibold rounded-lg hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300"
                    >
                      Seguir Comprando
                    </button>
                  </div>
                </div>
              ) : showSuccess ? (
                <div className="flex-1 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1 }}
                      className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <FaCheck className="text-3xl text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      ¡Compra Exitosa!
                    </h3>
                    <p className="text-gray-600 dark:text-purple-200">
                      Gracias por tu compra. Te enviaremos un email con los detalles.
                    </p>
                  </motion.div>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {items.map((item, index) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-purple-900/20 dark:to-fuchsia-900/20 backdrop-blur-sm border border-gray-200 dark:border-purple-300/20 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-fuchsia-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                            {item.quantity}
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                            {item.name}
                          </h3>
                          <p className="text-fuchsia-500 font-bold text-lg">
                            ${item.price}
                          </p>
                          
                          {/* Product details */}
                          <div className="flex gap-2 mt-2">
                            {item.color && (
                              <span className="text-xs bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300 px-2 py-1 rounded-full">
                                {item.color}
                              </span>
                            )}
                            {item.size && (
                              <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">
                                {item.size}
                              </span>
                            )}
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 mt-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-purple-700 dark:to-purple-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-purple-600 dark:hover:to-purple-500 transition-all duration-300 transform hover:scale-110"
                            >
                              <FaMinus className="text-xs" />
                            </button>
                            <span className="font-bold min-w-[2.5rem] text-center bg-white dark:bg-purple-800 px-3 py-1 rounded-lg border border-gray-200 dark:border-purple-600">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-purple-700 dark:to-purple-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-purple-600 dark:hover:to-purple-500 transition-all duration-300 transform hover:scale-110"
                            >
                              <FaPlus className="text-xs" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          <button
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          >
                            <FaHeart />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Coupon Section */}
                  <div className="px-6 py-4 border-t border-gray-200 dark:border-purple-300/20">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <FaPercent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fuchsia-500" />
                        <input
                          type="text"
                          placeholder="Código de cupón"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-purple-400 bg-white dark:bg-purple-900/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-purple-300"
                        />
                      </div>
                      <button
                        onClick={applyCoupon}
                        className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-semibold rounded-lg hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300"
                      >
                        Aplicar
                      </button>
                    </div>
                    {discount > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 p-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm flex items-center gap-2"
                      >
                        <FaGift />
                        <span>¡Descuento del {discount}% aplicado!</span>
                      </motion.div>
                    )}
                  </div>

                  {/* Checkout Section */}
                  <div className="p-6 border-t border-gray-200 dark:border-purple-300/20 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-purple-900/30 dark:to-fuchsia-900/30">
                    {!showCheckout ? (
                      <>
                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-700 dark:text-purple-200">Subtotal:</span>
                            <span className="font-semibold">${subtotal.toFixed(2)}</span>
                          </div>
                          {discount > 0 && (
                            <div className="flex justify-between items-center text-green-600 dark:text-green-400">
                              <span>Descuento ({discount}%):</span>
                              <span>-${discountAmount.toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-between items-center text-xl font-bold border-t pt-2">
                            <span className="text-gray-900 dark:text-white">Total:</span>
                            <span className="text-2xl text-fuchsia-500">${total.toFixed(2)}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowCheckout(true)}
                          className="w-full py-4 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-bold rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                        >
                          <FaCreditCard />
                          Proceder al Pago
                        </button>
                      </>
                    ) : (
                      <div className="space-y-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                          <FaCreditCard className="text-fuchsia-500" />
                          Finalizar Compra
                        </h3>
                        
                        <div className="grid grid-cols-1 gap-4">
                          <input
                            type="text"
                            placeholder="Nombre completo *"
                            value={customerData.name}
                            onChange={(e) => setCustomerData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full p-3 rounded-lg border border-gray-300 dark:border-purple-400 bg-white dark:bg-purple-900/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-purple-300"
                          />
                          <input
                            type="email"
                            placeholder="Correo electrónico *"
                            value={customerData.email}
                            onChange={(e) => setCustomerData(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full p-3 rounded-lg border border-gray-300 dark:border-purple-400 bg-white dark:bg-purple-900/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-purple-300"
                          />
                          <input
                            type="tel"
                            placeholder="Teléfono *"
                            value={customerData.phone}
                            onChange={(e) => setCustomerData(prev => ({ ...prev, phone: e.target.value }))}
                            className="w-full p-3 rounded-lg border border-gray-300 dark:border-purple-400 bg-white dark:bg-purple-900/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-purple-300"
                          />
                          <input
                            type="text"
                            placeholder="Dirección de envío"
                            value={customerData.address}
                            onChange={(e) => setCustomerData(prev => ({ ...prev, address: e.target.value }))}
                            className="w-full p-3 rounded-lg border border-gray-300 dark:border-purple-400 bg-white dark:bg-purple-900/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-purple-300"
                          />
                        </div>

                        <div className="flex gap-3 mt-6">
                          <button
                            onClick={() => setShowCheckout(false)}
                            className="flex-1 py-3 border-2 border-gray-300 dark:border-purple-400 text-gray-700 dark:text-purple-200 font-semibold rounded-lg hover:bg-gray-100 dark:hover:bg-purple-800/50 transition-colors"
                          >
                            Volver
                          </button>
                          <button
                            onClick={handleCheckout}
                            disabled={!customerData.name || !customerData.email || !customerData.phone}
                            className="flex-1 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-bold rounded-lg hover:from-fuchsia-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                          >
                            <FaCheck />
                            Confirmar ${total.toFixed(2)}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;

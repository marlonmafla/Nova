import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  CreditCard, 
  Truck, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Check, 
  X,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Package,
  Star,
  Heart,
  Eye
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useCartStore } from '@/shared/stores/cartStore';
import { salesService, CustomerData } from '@/services/api/salesService';
import { colorsService, Color } from '@/services/api/colorsService';
import { sizesService, Size } from '@/services/api/sizesService';
import { clientsService, Client } from '@/services/api/clientsService';
import { couponsService, CouponValidationResponse } from '@/services/api/couponsService';

interface SalesPageProps {}

const SalesPage: React.FC<SalesPageProps> = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice, getTotalItems } = useCartStore();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [saleCode, setSaleCode] = useState('');
  
  // Datos del backend
  const [colors, setColors] = useState<Color[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);
  const [existingClient, setExistingClient] = useState<Client | null>(null);
  
  // Datos del cliente
  const [customerData, setCustomerData] = useState<CustomerData>({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  
  // Configuración de venta
  const [paymentMethod, setPaymentMethod] = useState<'Efectivo' | 'Tarjeta' | 'Transferencia' | 'Credito'>('Efectivo');
  const [saleType, setSaleType] = useState<'Venta' | 'Pedido'>('Venta');
  const [observations, setObservations] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  // Cargar datos del backend al montar el componente
  useEffect(() => {
    const loadBackendData = async () => {
      try {
        const [colorsData, sizesData] = await Promise.all([
          colorsService.getAllColors(),
          sizesService.getAllSizes()
        ]);
        setColors(colorsData);
        setSizes(sizesData);
      } catch (error) {
        console.error('Error loading backend data:', error);
        toast.error('Error al cargar los datos del sistema');
      }
    };

    loadBackendData();
  }, []);

  // Buscar cliente existente cuando cambie el email
  useEffect(() => {
    const searchExistingClient = async () => {
      if (customerData.email.trim() !== '') {
        try {
          const client = await clientsService.findClientByEmail(customerData.email);
          if (client) {
            setExistingClient(client);
            setCustomerData(prev => ({
              ...prev,
              name: `${client.nombre} ${client.apellido}`,
              phone: client.telefono,
              address: prev.address // Mantener la dirección actual si existe
            }));
          } else {
            setExistingClient(null);
          }
        } catch (error) {
          console.error('Error searching client:', error);
        }
      }
    };

    const timeoutId = setTimeout(searchExistingClient, 500); // Debounce
    return () => clearTimeout(timeoutId);
  }, [customerData.email]);

  const totalAmount = getTotalPrice();
  const discountAmount = (totalAmount * discount) / 100;
  const finalAmount = totalAmount - discountAmount;

  // Validaciones
  const validateCustomerData = () => {
    return customerData.name.trim() !== '' && 
           customerData.email.trim() !== '' && 
           customerData.phone.trim() !== '';
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return items.length > 0;
      case 2:
        return validateCustomerData();
      case 3:
        return paymentMethod !== '';
      default:
        return true;
    }
  };

  // Manejo de cupones
  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Ingresa un código de cupón');
      return;
    }

    try {
       const validation = await couponsService.validateCoupon(couponCode.trim(), subtotal);
       
       if (validation.valid && validation.coupon) {
         const discountValue = validation.coupon.tipo_descuento === 'porcentaje' 
           ? validation.coupon.valor_descuento 
           : (validation.coupon.valor_descuento / subtotal) * 100;
           
         setDiscount(discountValue);
         toast.success(`¡Cupón aplicado! ${validation.coupon.descripcion}`);
         setCouponCode('');
       } else {
         toast.error(validation.message || 'Cupón inválido o expirado');
       }
     } catch (error) {
       console.error('Error applying coupon:', error);
       toast.error('Error al validar el cupón');
     }
  };

  // Navegación entre pasos
  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    } else {
      switch (currentStep) {
        case 1:
          toast.error('Agrega productos al carrito para continuar');
          break;
        case 2:
          toast.error('Completa todos los campos obligatorios');
          break;
        case 3:
          toast.error('Selecciona un método de pago');
          break;
      }
    }
  };

  const handlePreviousStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Procesamiento de la venta
  const handleProcessSale = async () => {
    if (!validateCustomerData() || items.length === 0) {
      toast.error('Verifica que todos los campos estén completos');
      return;
    }

    setIsProcessing(true);

    try {
      const sale = await salesService.createSaleFromCart(
        items,
        customerData,
        paymentMethod,
        saleType,
        finalAmount,
        discountAmount,
        0, // impuestos
        observations
      );

      setSaleCode(sale.codigo_venta);
      setIsSuccess(true);
      setCurrentStep(4);
      toast.success(`¡Venta procesada exitosamente! Código: ${sale.codigo_venta}`);
      
    } catch (error) {
      console.error('Error processing sale:', error);
      toast.error('Error al procesar la venta. Intenta nuevamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Finalizar venta
  const handleFinishSale = () => {
    clearCart();
    navigate('/');
    toast.success('¡Gracias por tu compra!');
  };

  const steps = [
    { number: 1, title: 'Carrito', icon: ShoppingCart },
    { number: 2, title: 'Datos', icon: User },
    { number: 3, title: 'Pago', icon: CreditCard },
    { number: 4, title: 'Confirmación', icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Volver a la tienda
            </button>
            
            <h1 className="text-2xl font-bold text-gray-900">
              Proceso de Venta
            </h1>
            
            <div className="flex items-center gap-2 text-gray-600">
              <ShoppingCart className="w-5 h-5" />
              <span>{getTotalItems()} productos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                  currentStep >= step.number
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {currentStep > step.number ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Step Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Cart Review */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Revisa tu carrito
                  </h2>
                  
                  {items.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Tu carrito está vacío</p>
                      <button
                        onClick={() => navigate('/')}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Ir a comprar
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div key={`${item.codigo_producto}-${item.codigo_talla}-${item.codigo_color}`} 
                             className="flex items-center gap-4 p-4 border rounded-lg">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                            {item.imagen_url ? (
                              <img src={item.imagen_url} alt={item.nombre_producto} className="w-full h-full object-cover rounded-lg" />
                            ) : (
                              <Package className="w-8 h-8 text-gray-400" />
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{item.nombre_producto}</h3>
                            <p className="text-sm text-gray-500">
                              Talla: {sizes.find(s => s.id === item.codigo_talla)?.name || item.codigo_talla} | 
                              Color: {colors.find(c => c.id === item.codigo_color)?.name || item.codigo_color}
                            </p>
                            {colors.find(c => c.id === item.codigo_color)?.hex_code && (
                              <div className="flex items-center gap-2 mt-1">
                                <div 
                                  className="w-4 h-4 rounded-full border border-gray-300"
                                  style={{ backgroundColor: colors.find(c => c.id === item.codigo_color)?.hex_code }}
                                />
                                <span className="text-xs text-gray-400">
                                  {colors.find(c => c.id === item.codigo_color)?.hex_code}
                                </span>
                              </div>
                            )}
                            <p className="text-lg font-semibold text-blue-600">
                              ${item.precio_unitario.toLocaleString()}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.codigo_producto, item.codigo_talla, item.codigo_color, item.quantity - 1)}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.codigo_producto, item.codigo_talla, item.codigo_color, item.quantity + 1)}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.codigo_producto, item.codigo_talla, item.codigo_color)}
                            className="text-red-500 hover:text-red-700 p-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      
                      {/* Coupon Section */}
                      <div className="border-t pt-4">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Código de cupón"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <button
                            onClick={applyCoupon}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                          >
                            Aplicar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 2: Customer Data */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Información del cliente
                  </h2>
                  
                  {/* Indicador de cliente existente */}
                  {existingClient && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-800">
                          Cliente encontrado: {existingClient.nombre} {existingClient.apellido}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre completo *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          value={customerData.name}
                          onChange={(e) => setCustomerData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Ingresa tu nombre completo"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correo electrónico *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="email"
                          value={customerData.email}
                          onChange={(e) => setCustomerData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teléfono *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="tel"
                          value={customerData.phone}
                          onChange={(e) => setCustomerData(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="+57 300 123 4567"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dirección
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          value={customerData.address}
                          onChange={(e) => setCustomerData(prev => ({ ...prev, address: e.target.value }))}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Dirección de entrega (opcional)"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment Method */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Método de pago y tipo de venta
                  </h2>
                  
                  <div className="space-y-6">
                    {/* Payment Method */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Método de pago
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          { value: 'Efectivo', label: 'Efectivo', icon: '💵' },
                          { value: 'Tarjeta', label: 'Tarjeta', icon: '💳' },
                          { value: 'Transferencia', label: 'Transferencia', icon: '🏦' },
                          { value: 'Credito', label: 'Crédito', icon: '📋' }
                        ].map((method) => (
                          <button
                            key={method.value}
                            onClick={() => setPaymentMethod(method.value as any)}
                            className={`p-3 border-2 rounded-lg text-center transition-all ${
                              paymentMethod === method.value
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="text-2xl mb-1">{method.icon}</div>
                            <div className="text-sm font-medium">{method.label}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Sale Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Tipo de venta
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: 'Venta', label: 'Venta directa', desc: 'Entrega inmediata' },
                          { value: 'Pedido', label: 'Pedido', desc: 'Entrega programada' }
                        ].map((type) => (
                          <button
                            key={type.value}
                            onClick={() => setSaleType(type.value as any)}
                            className={`p-4 border-2 rounded-lg text-left transition-all ${
                              saleType === type.value
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="font-medium text-gray-900">{type.label}</div>
                            <div className="text-sm text-gray-500">{type.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Observations */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Observaciones (opcional)
                      </label>
                      <textarea
                        value={observations}
                        onChange={(e) => setObservations(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Notas adicionales sobre la venta..."
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  {isSuccess ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                        ¡Venta procesada exitosamente!
                      </h2>
                      <p className="text-gray-600 mb-4">
                        Tu venta ha sido registrada con el código:
                      </p>
                      <div className="bg-gray-100 rounded-lg p-4 mb-6">
                        <p className="text-2xl font-bold text-blue-600">{saleCode}</p>
                      </div>
                      <div className="space-y-3">
                        <button
                          onClick={handleFinishSale}
                          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Finalizar y volver a la tienda
                        </button>
                        <button
                          onClick={() => window.print()}
                          className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          Imprimir comprobante
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 mb-6">
                        Confirmar venta
                      </h2>
                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h3 className="font-medium text-gray-900 mb-2">Resumen de la venta</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Cliente:</span>
                              <span>{customerData.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Email:</span>
                              <span>{customerData.email}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Teléfono:</span>
                              <span>{customerData.phone}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Método de pago:</span>
                              <span>{paymentMethod}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Tipo de venta:</span>
                              <span>{saleType}</span>
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={handleProcessSale}
                          disabled={isProcessing}
                          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isProcessing ? 'Procesando...' : 'Confirmar y procesar venta'}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Resumen del pedido
              </h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal ({getTotalItems()} productos)</span>
                  <span>${totalAmount.toLocaleString()}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Descuento ({discount}%)</span>
                    <span>-${discountAmount.toLocaleString()}</span>
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-blue-600">${finalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              {/* Navigation Buttons */}
              <div className="space-y-3">
                {currentStep < 4 && (
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep(currentStep)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {currentStep === 3 ? 'Revisar pedido' : 'Continuar'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                
                {currentStep > 1 && currentStep < 4 && (
                  <button
                    onClick={handlePreviousStep}
                    className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Volver
                  </button>
                )}
              </div>
              
              {/* Security Badge */}
              <div className="mt-6 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span>Transacción segura</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesPage;
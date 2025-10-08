import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/shared/stores/cartStore';
import { useCheckout } from '@/contexts/CheckoutContext';
import { toast } from 'react-toastify';

interface ProductVariant {
  size: string;
  color: string;
  quantity: number;
}

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    codigo_producto: string;
    nombre: string;
    nombre_producto?: string;
    precio_unitario: number;
    imagen_url?: string;
    imagen_principal?: string;
    imagenes?: string[];
    descripcion?: string;
    rating?: number;
    reviews?: number;
    discount?: number;
    sizes?: string[];
    colors?: string[];
    stock?: number;
  } | null;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  isOpen,
  onClose,
  product
}) => {
  const [selectedVariants, setSelectedVariants] = useState<ProductVariant[]>([]);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  
  const { addItem } = useCartStore();
  const { openCheckout } = useCheckout();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Default sizes and colors if not provided
  const defaultSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const defaultColors = [
    { name: 'Negro', value: '#000000' },
    { name: 'Blanco', value: '#FFFFFF' },
    { name: 'Rojo', value: '#EF4444' },
    { name: 'Azul', value: '#3B82F6' },
    { name: 'Verde', value: '#10B981' },
    { name: 'Amarillo', value: '#F59E0B' },
    { name: 'Rosa', value: '#EC4899' },
    { name: 'Púrpura', value: '#8B5CF6' }
  ];

  const sizes = product?.sizes || defaultSizes;
  const colors = defaultColors;

  useEffect(() => {
    if (isOpen && product) {
      console.log('🔍 ProductDetailModal opened with product:', product);
      setSelectedVariants([]);
      setSelectedSize(sizes[0] || '');
      setSelectedColor(colors[0]?.name || '');
      setQuantity(1);
    }
  }, [isOpen, product]);

  // Simplificar la validación - solo verificar lo esencial
  if (!isOpen) {
    console.log('🔍 Modal closed - isOpen:', isOpen);
    return null;
  }

  if (!product) {
    console.log('🔍 No product provided');
    return null;
  }

  console.log('✅ ProductDetailModal RENDERING - isOpen:', isOpen, 'product:', product);
  console.log('🎯 Modal should be visible now with z-index 999999');
  console.log('🔍 Modal backdrop should have dark background');
  console.log('🔍 Modal content should be white with shadow');
  
  const discountedPrice = product.discount 
    ? product.precio_unitario * (1 - product.discount / 100)
    : product.precio_unitario;

  const addVariant = () => {
    if (!selectedSize || !selectedColor || quantity <= 0) return;

    const existingVariantIndex = selectedVariants.findIndex(
      v => v.size === selectedSize && v.color === selectedColor
    );

    if (existingVariantIndex >= 0) {
      const newVariants = [...selectedVariants];
      newVariants[existingVariantIndex].quantity += quantity;
      setSelectedVariants(newVariants);
    } else {
      setSelectedVariants([
        ...selectedVariants,
        { size: selectedSize, color: selectedColor, quantity }
      ]);
    }

    setQuantity(1);
  };

  const removeVariant = (index: number) => {
    setSelectedVariants(selectedVariants.filter((_, i) => i !== index));
  };

  const updateVariantQuantity = (index: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeVariant(index);
      return;
    }

    const newVariants = [...selectedVariants];
    newVariants[index].quantity = newQuantity;
    setSelectedVariants(newVariants);
  };

  const getTotalQuantity = () => {
    return selectedVariants.reduce((total, variant) => total + variant.quantity, 0);
  };

  const getTotalPrice = () => {
    return getTotalQuantity() * discountedPrice;
  };

  const addToCart = () => {
    if (selectedVariants.length === 0) {
      // Si no hay variantes seleccionadas, agregar el producto base
      const defaultSize = {
        codigo_talla: selectedSize || 'M',
        nombre: selectedSize || 'Mediano',
        descripcion: 'Talla por defecto',
        estado: true
      };
      
      const defaultColor = {
        codigo_color: selectedColor || 'NEGRO',
        nombre: selectedColor || 'Negro',
        codigo_hex: '#000000',
        estado: true
      };
      
      addItem(product, defaultSize, defaultColor, quantity);
    } else {
      // Agregar cada variante seleccionada
      selectedVariants.forEach(variant => {
        const variantSize = {
          codigo_talla: variant.size,
          nombre: variant.size,
          descripcion: `Talla ${variant.size}`,
          estado: true
        };
        
        const variantColor = {
          codigo_color: variant.color,
          nombre: variant.color,
          codigo_hex: '#000000',
          estado: true
        };
        
        addItem(product, variantSize, variantColor, variant.quantity);
      });
    }

    // Obtener el número total de productos en el carrito después de agregar
    const { items } = useCartStore.getState();
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalVariants = selectedVariants.length || 1;

    // Enhanced toast notification with cart preview
    toast.success(
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
          <ShoppingCart className="w-8 h-8 text-white" />
        </div>
        <div>
          <p className="font-semibold text-gray-800">¡Producto agregado!</p>
          <p className="text-sm text-gray-600">
            {totalVariants > 1 ? `${totalVariants} variantes agregadas` : 'Agregado al carrito'} • {totalItems} productos total
          </p>
        </div>
      </div>,
      {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        className: "bg-white shadow-2xl border border-gray-100",
        bodyClassName: "text-gray-800",
        progressClassName: "bg-gradient-to-r from-green-400 to-blue-500",
        icon: false,
        onClick: () => openCheckout()
      }
    );

    // Limpiar variantes seleccionadas después de agregar
    setSelectedVariants([]);
    setQuantity(1);
    onClose();
  };

  const scrollToVariants = () => {
    if (scrollContainerRef.current) {
      const variantSection = scrollContainerRef.current.querySelector('[data-scroll-target="variants"]');
      if (variantSection) {
        variantSection.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }
  };

  return (
    <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            style={{ 
              zIndex: 999999, 
              position: 'fixed', 
              top: '0px', 
              left: '0px', 
              right: '0px', 
              bottom: '0px',
              width: '100vw',
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(4px)'
            }}
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-[85vw] h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
              style={{ 
                zIndex: 1000000, 
                position: 'relative',
                maxWidth: '1200px',
                maxHeight: '800px',
                minWidth: '800px',
                minHeight: '600px',
                backgroundColor: 'white',
                borderRadius: '16px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                margin: '0 auto'
              }}
              onClick={(e) => e.stopPropagation()}
            >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              style={{ zIndex: 1000001, position: 'absolute' }}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex h-full">
              {/* Product Image - Balanced proportions */}
              <div className="w-[50%] bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden flex items-center justify-center p-4">
                <img
                  src={(product.imagenes && product.imagenes.length > 0) ? product.imagenes[0] : (product.imagen_principal || product.imagen_url || '/api/placeholder/600/600')}
                  alt={product.nombre}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                />
                
                {/* Badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-3">
                  {product.discount && (
                    <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
                      -{product.discount}%
                    </span>
                  )}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-6 right-6 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                >
                  <Heart 
                    className={cn(
                      "w-5 h-5 transition-colors",
                      isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
                    )}
                  />
                </button>
              </div>

              {/* Product Details - Balanced proportions */}
              <div ref={scrollContainerRef} className="w-[50%] p-6 overflow-y-auto relative bg-gradient-to-br from-white to-gray-50 scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-purple-100">
                {/* Scroll Down Button - Adjusted size */}
                <button
                  onClick={scrollToVariants}
                  className="absolute top-4 right-4 z-10 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white p-3 rounded-xl shadow-lg transition-all duration-300 animate-bounce hover:animate-pulse transform hover:scale-110"
                  title="Ver opciones de variantes"
                >
                  <ChevronDown className="w-5 h-5" />
                </button>

                <div className="space-y-6 pb-4">
                  {/* Product Info Header - Adjusted spacing */}
                  <div className="relative bg-gradient-to-br from-purple-50 via-white to-blue-50 p-6 rounded-2xl border border-purple-100 shadow-md">
                    {/* Decorative Elements - Smaller */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-200/30 to-blue-200/30 rounded-full blur-lg"></div>
                    <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-pink-200/30 to-purple-200/30 rounded-full blur-md"></div>
                    
                    <div className="relative z-10">
                      <h1 className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-purple-600 via-blue-600 to-purple-800 bg-clip-text text-transparent mb-3 leading-tight">
                        {product.nombre}
                      </h1>
                      
                      {/* Rating - Adjusted size */}
                      {product.rating && (
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-200 shadow-sm">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    "w-4 h-4 transition-all duration-200",
                                    i < Math.floor(product.rating!)
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-gray-300"
                                  )}
                                />
                              ))}
                            </div>
                            <span className="text-sm font-semibold text-yellow-700 ml-1">
                              {product.rating}
                            </span>
                          </div>
                          <span className="text-sm text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                            ({product.reviews || 0} reseñas)
                          </span>
                        </div>
                      )}

                      {/* Price Section - Adjusted size */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-xl shadow-lg">
                          <span className="text-xl lg:text-2xl font-black">
                            ${discountedPrice.toLocaleString()}
                          </span>
                        </div>
                        {product.discount && (
                          <div className="flex items-center gap-2">
                            <span className="text-lg text-gray-400 line-through bg-gray-100 px-2 py-1 rounded-lg">
                              ${product.precio_unitario.toLocaleString()}
                            </span>
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                              -{product.discount}% OFF
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Enhanced Description */}
                      {product.descripcion && (
                        <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                          <p className="text-gray-700 leading-relaxed text-sm font-medium">
                            {product.descripcion}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Variant Selection - Enhanced for Large Screen */}
                  <div data-scroll-target="variants" className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-8 rounded-3xl border-2 border-purple-200 shadow-xl">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-2xl">
                        <ShoppingCart className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                        Personaliza tu Producto
                      </h3>
                    </div>
                    
                    {/* Size Selection - Enhanced for Large Screen */}
                    <div className="mb-8">
                      <label className="flex items-center gap-3 text-xl font-bold text-gray-800 mb-6">
                        📏 <span>Selecciona tu Talla</span>
                      </label>
                      <div className="grid grid-cols-6 gap-4">
                        {sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                              "relative px-6 py-4 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg",
                              selectedSize === size
                                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl scale-105 ring-4 ring-purple-200"
                                : "bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-300 hover:shadow-xl"
                            )}
                          >
                            {size}
                            {selectedSize === size && (
                              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                                ✓
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color Selection - Enhanced for Large Screen */}
                    <div className="mb-8">
                      <label className="flex items-center gap-3 text-xl font-bold text-gray-800 mb-6">
                        🎨 <span>Elige tu Color Favorito</span>
                      </label>
                      <div className="grid grid-cols-3 gap-4">
                        {colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => setSelectedColor(color.name)}
                            className={cn(
                              "relative flex items-center gap-4 px-6 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg",
                              selectedColor === color.name
                                ? "bg-white border-3 border-purple-500 shadow-xl scale-105 ring-4 ring-purple-200"
                                : "bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl"
                            )}
                          >
                            <div
                              className="w-8 h-8 rounded-full border-2 border-gray-300 shadow-inner"
                              style={{ backgroundColor: color.value }}
                            />
                            <span className="text-gray-700">{color.name}</span>
                            {selectedColor === color.name && (
                              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                                ✓
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Scroll Indicator - Enhanced */}
                    <div className="text-center py-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl border-2 border-purple-400 mb-8 shadow-xl">
                      <p className="text-xl font-bold text-white">⬇️ ¡Continúa para agregar variantes! ⬇️</p>
                      <p className="text-base text-purple-100">Combina múltiples colores y tallas</p>
                    </div>

                    {/* Quantity Selection - Enhanced for Large Screen */}
                    <div className="bg-gradient-to-r from-purple-100 to-indigo-100 p-8 rounded-2xl border-2 border-purple-300 shadow-inner">
                      <label className="flex items-center gap-3 text-xl font-bold text-purple-800 mb-6">
                        🔢 <span>Cantidad Deseada</span>
                      </label>
                      <div className="flex items-center justify-center gap-6">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 10))}
                          className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-110 shadow-lg"
                          title="Restar 10"
                        >
                          -10
                        </button>
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="p-4 bg-red-400 hover:bg-red-500 text-white rounded-2xl transition-all duration-200 transform hover:scale-110 shadow-lg"
                        >
                          <Minus className="w-7 h-7" />
                        </button>
                        <div className="bg-white p-3 rounded-2xl border-3 border-purple-400 shadow-xl">
                          <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-20 text-center font-black text-2xl text-purple-700 bg-transparent focus:outline-none"
                            min="1"
                          />
                        </div>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setQuantity(quantity + 10)}
                          className="px-2 py-1 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white rounded-md font-semibold text-sm transition-all duration-200 transform hover:scale-105 shadow-md"
                          title="Sumar 10"
                        >
                          +10
                        </button>
                      </div>
                      <div className="flex justify-center gap-2 mt-4">
                        <button
                          onClick={() => setQuantity(10)}
                          className="px-4 py-2 text-sm bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 transform hover:scale-105 shadow-md font-semibold"
                        >
                          10
                        </button>
                        <button
                          onClick={() => setQuantity(25)}
                          className="px-4 py-2 text-sm bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 transform hover:scale-105 shadow-md font-semibold"
                        >
                          25
                        </button>
                        <button
                          onClick={() => setQuantity(50)}
                          className="px-4 py-2 text-sm bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 transform hover:scale-105 shadow-md font-semibold"
                        >
                          50
                        </button>
                        <button
                          onClick={() => setQuantity(100)}
                          className="px-4 py-2 text-sm bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 transform hover:scale-105 shadow-md font-semibold"
                        >
                          100
                        </button>
                      </div>
                    </div>

                    {/* Add Variant Button - Enhanced */}
                    <div className="sticky bottom-0 bg-gradient-to-t from-white via-white to-transparent pt-6 border-t-2 border-purple-200 z-10 mt-6">
                      <div className="bg-gradient-to-r from-purple-400 to-indigo-500 p-2 rounded-lg mb-3 shadow-md">
                        <p className="text-center text-white text-sm font-semibold">🎯 ¡Agrega cada combinación que desees! 🎯</p>
                        <p className="text-center text-purple-100 text-xs">Puedes crear múltiples variantes</p>
                      </div>
                      <button
                        onClick={addVariant}
                        disabled={!selectedSize || !selectedColor}
                        className="w-full py-3 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-white rounded-xl font-bold text-lg hover:from-purple-600 hover:via-indigo-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-102 border-2 border-purple-300"
                      >
                        <div className="bg-white bg-opacity-20 p-1 rounded-full">
                          <Plus className="w-5 h-5" />
                        </div>
                        <div className="text-center">
                          <div className="text-lg">➕ AGREGAR VARIANTE</div>
                          <div className="text-sm font-medium opacity-90">
                            {quantity} × {selectedColor} × {selectedSize}
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Selected Variants - Enhanced Display */}
                  {selectedVariants.length > 0 && (
                    <div className="space-y-4 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 p-4 rounded-xl border-2 border-purple-300 shadow-lg">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-lg text-purple-800 flex items-center gap-2">
                          <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-1 rounded-lg">
                            <ShoppingCart className="w-4 h-4 text-white" />
                          </div>
                          ✅ Variantes Seleccionadas
                        </h4>
                        <span className="text-sm text-purple-800 bg-gradient-to-r from-purple-200 to-indigo-200 px-3 py-1 rounded-full border border-purple-400 font-semibold shadow-sm">
                          {selectedVariants.length} variante{selectedVariants.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                      <div className="space-y-3 max-h-40 overflow-y-auto">
                        {selectedVariants.map((variant, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-5 bg-white rounded-xl border-3 border-gray-200 hover:border-emerald-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-102"
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className="w-8 h-8 rounded-full border-3 border-gray-300 shadow-lg"
                                style={{ backgroundColor: colors.find(c => c.name === variant.color)?.value || '#000' }}
                              />
                              <div>
                                <span className="font-bold text-lg text-gray-800">
                                  {variant.quantity}x {variant.color} - Talla {variant.size}
                                </span>
                                <div className="text-base text-purple-600 font-semibold">
                                  ${(variant.quantity * discountedPrice).toLocaleString()}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateVariantQuantity(index, variant.quantity - 1)}
                                className="p-2 bg-red-400 hover:bg-red-500 text-white rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                                title="Reducir cantidad"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-12 text-center font-bold text-lg bg-gradient-to-r from-purple-100 to-indigo-100 py-1 px-2 rounded-lg border border-purple-300 shadow-sm">{variant.quantity}</span>
                              <button
                                onClick={() => updateVariantQuantity(index, variant.quantity + 1)}
                                className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                                title="Aumentar cantidad"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => removeVariant(index)}
                                className="p-2 text-white bg-red-500 hover:bg-red-600 rounded-lg ml-1 transition-all duration-200 transform hover:scale-105 shadow-md"
                                title="Eliminar variante"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {/* Total - Enhanced */}
                      <div className="border-t-3 border-emerald-400 pt-6">
                        <div className="bg-gradient-to-r from-purple-200 via-indigo-200 to-pink-200 p-6 rounded-2xl border-3 border-purple-400 shadow-2xl">
                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-black text-purple-800 flex items-center gap-2">
                              🛍️ Total Final:
                            </span>
                            <div className="text-right">
                              <div className="text-3xl font-black text-purple-800">{getTotalQuantity()} productos</div>
                              <div className="text-2xl font-bold text-purple-600">${getTotalPrice().toLocaleString()}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Add to Cart Button - Enhanced */}
                  <button
                    onClick={addToCart}
                    disabled={selectedVariants.length === 0 && (!selectedSize || !selectedColor)}
                    className="w-full py-6 bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 text-white rounded-2xl font-black text-2xl hover:from-purple-700 hover:via-indigo-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-4 shadow-2xl hover:shadow-3xl transform hover:scale-105 border-4 border-purple-300"
                  >
                    <div className="bg-white bg-opacity-20 p-3 rounded-full">
                      <ShoppingCart className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <div>🛒 AGREGAR AL CARRITO</div>
                      <div className="text-lg font-semibold opacity-90">
                        {selectedVariants.length > 0 
                          ? `${getTotalQuantity()} productos - $${getTotalPrice().toLocaleString()}` 
                          : `${quantity} productos - $${(quantity * discountedPrice).toLocaleString()}`
                        }
                      </div>
                    </div>
                  </button>

                  {/* Features - Enhanced */}
                  <div className="grid grid-cols-3 gap-6 pt-6 border-t-3 border-purple-200">
                    <div className="text-center bg-gradient-to-b from-purple-100 to-indigo-100 p-4 rounded-xl border-2 border-purple-300 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-3 rounded-full mx-auto mb-3 w-fit">
                        <Truck className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-bold text-purple-800">Envío Gratis</div>
                      <div className="text-xs text-purple-600">En compras +$50</div>
                    </div>
                    <div className="text-center bg-gradient-to-b from-purple-100 to-indigo-100 p-4 rounded-xl border-2 border-purple-300 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-3 rounded-full mx-auto mb-3 w-fit">
                        <Shield className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-bold text-purple-800">Garantía</div>
                      <div className="text-xs text-purple-600">Calidad asegurada</div>
                    </div>
                    <div className="text-center bg-gradient-to-b from-purple-100 to-indigo-100 p-4 rounded-xl border-2 border-purple-300 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-3 rounded-full mx-auto mb-3 w-fit">
                        <RotateCcw className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-bold text-purple-800">30 días</div>
                      <div className="text-xs text-purple-600">Para devoluciones</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
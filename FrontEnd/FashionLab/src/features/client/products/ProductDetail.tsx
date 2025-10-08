import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiArrowLeft, 
  FiHeart, 
  FiShare2, 
  FiShoppingCart, 
  FiMinus, 
  FiPlus,
  FiStar,
  FiTruck,
  FiShield,
  FiRefreshCw
} from 'react-icons/fi';
import { useProduct, useProductSizeColors } from '../../../hooks/useApi';
import { useCartStore } from '@/shared/stores/cartStore';
import { Product, Size, Color } from '../../../services/api/types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const { data: product, isLoading, error } = useProduct(id || '');
  const { data: variants } = useProductSizeColors();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Producto no encontrado
          </h2>
          <button
            onClick={() => navigate('/')}
            className="text-primary-600 hover:text-primary-700"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  // Filtrar variantes para este producto
  const productVariants = variants?.filter(v => v.codigo_producto === product.codigo_producto) || [];
  
  // Obtener tallas y colores únicos
  const availableSizes = [...new Set(productVariants.map(v => v.talla))].filter(Boolean) as Size[];
  const availableColors = [...new Set(productVariants.map(v => v.color))].filter(Boolean) as Color[];

  // Obtener stock disponible para la combinación seleccionada
  const getAvailableStock = () => {
    if (!selectedSize || !selectedColor) return 0;
    const variant = productVariants.find(
      v => v.codigo_talla === selectedSize.codigo_talla && 
           v.codigo_color === selectedColor.codigo_color
    );
    return variant?.stock || 0;
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Por favor selecciona una talla y color');
      return;
    }

    const availableStock = getAvailableStock();
    if (availableStock < quantity) {
      alert('Stock insuficiente');
      return;
    }

    addItem({
      codigo_producto: product.codigo_producto,
      nombre_producto: product.nombre_producto,
      precio_unitario: product.precio_unitario,
      codigo_talla: selectedSize.codigo_talla,
      codigo_color: selectedColor.codigo_color,
      quantity,
      imagen_url: product.imagen_principal || product.imagen_url || (product.imagenes && product.imagenes[0]) || undefined
    });

    alert('Producto agregado al carrito');
  };

  const images = product.imagen_principal ? [product.imagen_principal] : ['/placeholder-product.jpg'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <FiArrowLeft className="mr-2" />
            Volver
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Galería de imágenes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Imagen principal */}
            <div className="aspect-square bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={images[selectedImageIndex]}
                alt={product.nombre_producto}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Miniaturas */}
            {images.length > 1 && (
              <div className="flex space-x-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImageIndex === index
                        ? 'border-primary-500'
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.nombre_producto} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Información del producto */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Título y precio */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {product.nombre_producto}
                </h1>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-2 rounded-full ${
                      isLiked
                        ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400'
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FiHeart className={isLiked ? 'fill-current' : ''} />
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                    <FiShare2 />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-primary-600">
                  ${product.precio_unitario?.toLocaleString()}
                </span>
                {product.categoria && (
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 rounded-full text-sm">
                    {product.categoria.nombre_categoria}
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="fill-current" />
                  ))}
                </div>
                <span className="text-gray-600 dark:text-gray-300">(4.8) 124 reseñas</span>
              </div>
            </div>

            {/* Descripción */}
            {product.descripcion && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Descripción
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {product.descripcion}
                </p>
              </div>
            )}

            {/* Selección de talla */}
            {availableSizes.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Talla
                </h3>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size.codigo_talla}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg font-medium ${
                        selectedSize?.codigo_talla === size.codigo_talla
                          ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400 dark:border-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {size.nombre_talla}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Selección de color */}
            {availableColors.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Color
                </h3>
                <div className="flex flex-wrap gap-3">
                  {availableColors.map((color) => (
                    <button
                      key={color.codigo_color}
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center space-x-2 px-4 py-2 border rounded-lg ${
                        selectedColor?.codigo_color === color.codigo_color
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                          : 'border-gray-300 hover:border-gray-400 dark:border-gray-600'
                      }`}
                    >
                      <div
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: color.codigo_hex || '#ccc' }}
                      />
                      <span className="text-gray-700 dark:text-gray-300">
                        {color.nombre_color}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock disponible */}
            {selectedSize && selectedColor && (
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Stock disponible: {getAvailableStock()} unidades
              </div>
            )}

            {/* Cantidad */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Cantidad
              </h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <FiMinus />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor || getAvailableStock() < quantity}
                className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <FiShoppingCart />
                <span>Agregar al carrito</span>
              </button>
              
              <button className="w-full border border-primary-600 text-primary-600 py-3 px-6 rounded-lg font-semibold hover:bg-primary-50 dark:hover:bg-primary-900">
                Comprar ahora
              </button>
            </div>

            {/* Información adicional */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                <FiTruck className="text-green-600" />
                <span>Envío gratis en compras mayores a $50.000</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                <FiShield className="text-blue-600" />
                <span>Garantía de 30 días</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                <FiRefreshCw className="text-purple-600" />
                <span>Devoluciones fáciles</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

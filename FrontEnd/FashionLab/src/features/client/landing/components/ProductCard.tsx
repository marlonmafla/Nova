import { motion } from "framer-motion";
import { FaHeart, FaEye, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";
import { Product, Category, Brand, Size, Color } from "../../../../services/api/types";
import { useCartStore } from "../../../../shared/stores/cartStore";
import { toast } from "react-toastify";
import { Sparkles, Star, Zap, Gem } from "lucide-react";

interface ProductCardProps {
  product: Product;
  categories?: Category[];
  brands?: Brand[];
  sizes?: Size[];
  colors?: Color[];
  onClick: () => void;
}

const ProductCard = ({ 
  product, 
  categories, 
  brands, 
  sizes, 
  colors, 
  onClick 
}: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCartStore();

  // Obtener información relacionada
  const category = categories?.find(c => c.codigo_categoria === product.codigo_categoria);
  const brand = brands?.find(b => b.codigo_marca === product.codigo_marca);
  
  // Obtener tallas y colores disponibles para este producto
  const availableSizes = sizes?.filter(size => 
    product.productSizeColors?.some(psc => psc.codigo_talla === size.codigo_talla)
  ) || [];
  
  const availableColors = colors?.filter(color => 
    product.productSizeColors?.some(psc => psc.codigo_color === color.codigo_color)
  ) || [];

  const handleAddToCart = (e: React.MouseEvent) => {
    console.log('🛒 ProductCard handleAddToCart called!');
    console.log('🛒 Event:', e);
    console.log('🛒 Product:', product);
    console.log('🛒 Available sizes:', availableSizes);
    console.log('🛒 Available colors:', availableColors);
    
    e.stopPropagation();
    
    if (availableSizes.length === 0 || availableColors.length === 0) {
      console.log('❌ No variants available');
      toast.error("Este producto no tiene variantes disponibles");
      return;
    }

    // Agregar con la primera talla y color disponibles por defecto
    const defaultSize = availableSizes[0];
    const defaultColor = availableColors[0];
    
    console.log('🛒 Default size:', defaultSize);
    console.log('🛒 Default color:', defaultColor);
    console.log('🛒 About to call addItem');
    
    // Usar la interfaz correcta del cartStore consolidado
    addItem(product, defaultSize, defaultColor, 1);

    console.log('🛒 addItem called successfully');

    // Obtener el número total de productos en el carrito después de agregar
    const { items } = useCartStore.getState();
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);
    
    console.log('🛒 Total items in cart:', totalItems);
    console.log('🛒 Cart items:', items);
    toast.success(
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900">{product.nombre_producto}</p>
          <p className="text-sm text-gray-600">Agregado al carrito • {totalItems} productos total</p>
        </div>
      </div>,
      {
        duration: 3000,
        style: {
          background: 'white',
          color: '#1f2937',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }
      }
    );
  };

  const handleToggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    toast.success(isLiked ? "Eliminado de favoritos" : "Agregado a favoritos");
  };

  return (
    <motion.div
      className="group relative overflow-hidden cursor-pointer"
      whileHover={{ 
        scale: 1.03,
        y: -8,
        transition: { duration: 0.4, ease: "easeOut" }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Magical Background Container */}
      <div className="relative bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20 rounded-3xl overflow-hidden shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border border-transparent hover:border-purple-300/50">
        
        {/* Animated Border Glow */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse">
          <div className="absolute inset-[2px] rounded-3xl bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20"></div>
        </div>

        {/* Sparkle Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
              style={{
                left: `${10 + i * 12}%`,
                top: `${15 + (i % 3) * 25}%`,
              }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Premium Badge */}
        <div className="absolute top-4 left-4 z-20">
          <motion.div
            className="flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg"
            animate={{
              boxShadow: [
                "0 0 20px rgba(251, 191, 36, 0.5)",
                "0 0 30px rgba(251, 191, 36, 0.8)",
                "0 0 20px rgba(251, 191, 36, 0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Gem className="w-3 h-3" />
            <span>PREMIUM</span>
          </motion.div>
        </div>

        {/* Image Container with Enhanced Effects */}
        <div className="relative h-72 overflow-hidden">
          {product.imagen_principal ? (
            <motion.img
              src={product.imagen_principal}
              alt={product.nombre_producto}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.15, rotate: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ) : product.imagen_url ? (
            <motion.img
              src={product.imagen_url}
              alt={product.nombre_producto}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.15, rotate: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-indigo-400 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-16 h-16 text-white/80" />
              </motion.div>
            </div>
          )}
          
          {/* Magical Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Floating Action Buttons */}
          <div className="absolute top-4 right-4 flex flex-col space-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-8 group-hover:translate-x-0">
            <motion.button
              onClick={handleToggleLike}
              className={`p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-lg ${
                isLiked 
                  ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-pink-500/50' 
                  : 'bg-white/90 text-gray-700 hover:bg-gradient-to-r hover:from-pink-500 hover:to-red-500 hover:text-white hover:shadow-pink-500/50'
              }`}
              whileHover={{ scale: 1.15, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaHeart size={18} />
            </motion.button>
            
            <motion.button
              onClick={(e) => {
                console.log('🔍 ProductCard Ver Detalles button clicked!');
                console.log('🔍 Event:', e);
                console.log('🔍 Product:', product);
                e.stopPropagation();
                console.log('🔍 About to call onClick function');
                onClick();
                console.log('🔍 onClick function called successfully');
              }}
              className="p-3 rounded-full bg-white/90 text-gray-700 hover:bg-gradient-to-r hover:from-purple-500 hover:to-indigo-500 hover:text-white backdrop-blur-md transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
              whileHover={{ scale: 1.15, rotate: -10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaEye size={18} />
            </motion.button>
          </div>

          {/* Enhanced Stock Badge */}
          {product.stock !== undefined && (
            <div className="absolute bottom-4 left-4">
              <motion.span 
                className={`flex items-center space-x-1 px-3 py-2 rounded-full text-sm font-bold backdrop-blur-md shadow-lg ${
                  product.stock > 0 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-500/50' 
                    : 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-red-500/50'
                }`}
                animate={product.stock > 0 ? {
                  boxShadow: [
                    "0 0 20px rgba(34, 197, 94, 0.5)",
                    "0 0 30px rgba(34, 197, 94, 0.8)",
                    "0 0 20px rgba(34, 197, 94, 0.5)",
                  ],
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap className="w-4 h-4" />
                <span>{product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}</span>
              </motion.span>
            </div>
          )}
        </div>

        {/* Enhanced Content Section */}
        <div className="relative p-6 bg-gradient-to-br from-white/95 to-purple-50/50 dark:from-gray-800/95 dark:to-purple-900/20">
          {/* Category & Brand with Enhanced Styling */}
          <div className="flex items-center justify-between mb-3">
            {category && (
              <motion.span 
                className="text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-1.5 rounded-full shadow-lg"
                whileHover={{ scale: 1.05 }}
              >
                {category.nombre_categoria}
              </motion.span>
            )}
            {brand && (
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                {brand.nombre_marca}
              </span>
            )}
          </div>

          {/* Enhanced Product Name */}
          <motion.h3 
            className="text-xl font-bold bg-gradient-to-r from-gray-800 via-purple-800 to-pink-800 dark:from-white dark:via-purple-200 dark:to-pink-200 bg-clip-text text-transparent mb-3 line-clamp-2"
            whileHover={{ scale: 1.02 }}
          >
            {product.nombre_producto}
          </motion.h3>

          {/* Description with Gradient */}
          {product.descripcion_producto && (
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 leading-relaxed">
              {product.descripcion_producto}
            </p>
          )}

          {/* Enhanced Variants Info */}
          <div className="flex items-center space-x-4 mb-4">
            {availableSizes.length > 0 && (
              <div className="flex items-center space-x-1 text-xs font-medium text-purple-600 dark:text-purple-400">
                <Star className="w-3 h-3" />
                <span>{availableSizes.length} talla{availableSizes.length !== 1 ? 's' : ''}</span>
              </div>
            )}
            {availableColors.length > 0 && (
              <div className="flex items-center space-x-1 text-xs font-medium text-pink-600 dark:text-pink-400">
                <Sparkles className="w-3 h-3" />
                <span>{availableColors.length} color{availableColors.length !== 1 ? 'es' : ''}</span>
              </div>
            )}
          </div>

          {/* Enhanced Price & Add to Cart */}
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                ${product.precio_unitario?.toLocaleString()}
              </span>
            </motion.div>
            
            <motion.button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || availableSizes.length === 0 || availableColors.length === 0}
              className="group/btn relative flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white rounded-2xl hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Button Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <FaShoppingCart size={16} />
              </motion.div>
              <span className="font-bold relative z-10">Agregar</span>
              
              {/* Sparkle Effect on Button */}
              <motion.div
                className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: 0.5,
                }}
              />
            </motion.button>
          </div>
        </div>

        {/* Magical Floating Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-0 group-hover:opacity-70"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -100],
                opacity: [0, 0.7, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
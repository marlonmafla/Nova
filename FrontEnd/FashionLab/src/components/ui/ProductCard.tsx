import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye, Star, Sparkles } from 'lucide-react';
import { useCartStore } from '@/shared/stores/cartStore';
import { useSalesStore } from '@/shared/stores/salesStore';
import { useCheckout } from '@/contexts/CheckoutContext';
import { toast } from 'react-toastify';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: {
    codigo_producto: string;
    nombre: string;
    precio_unitario: number;
    imagen_url?: string;
    imagenes?: string[];
    descripcion?: string;
    rating?: number;
    reviews?: number;
    discount?: number;
    isNew?: boolean;
    isFeatured?: boolean;
  };
  onAddToCart?: (product: any) => void;
  onViewDetails?: (product: any) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
  className
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const discountedPrice = product.discount 
    ? product.precio_unitario * (1 - product.discount / 100)
    : product.precio_unitario;
  const { addSaleFromProduct } = useSalesStore();

  return (
    <motion.div
      className={cn(
        "group relative bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100/50",
        "hover:shadow-2xl transition-all duration-500 cursor-pointer backdrop-blur-sm",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-purple-500/5 before:to-pink-500/5 before:opacity-0 before:hover:opacity-100 before:transition-opacity before:duration-500",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails?.(product)}
      whileHover={{ y: -12, scale: 1.02 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-sm" />
      
      {/* Sparkle Effect */}
      <motion.div
        className="absolute top-4 right-4 z-20"
        animate={isHovered ? { rotate: 360, scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles className="w-5 h-5 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.div>

      {/* Enhanced Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <motion.span 
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            ✨ NUEVO
          </motion.span>
        )}
        {product.discount && (
          <motion.span 
            className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            🔥 -{product.discount}%
          </motion.span>
        )}
        {product.isFeatured && (
          <motion.span 
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            ⭐ DESTACADO
          </motion.span>
        )}
      </div>

      {/* Enhanced Favorite Button */}
      <motion.button
        className="absolute top-4 right-16 z-10 p-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-xl border border-white/20"
        onClick={(e) => {
          e.stopPropagation();
          setIsFavorite(!isFavorite);
        }}
        whileHover={{ scale: 1.15, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Heart 
          className={cn(
            "w-5 h-5 transition-all duration-300",
            isFavorite ? "fill-red-500 text-red-500 scale-110" : "text-gray-600 hover:text-red-400"
          )}
        />
      </motion.button>

      {/* Enhanced Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img
          src={(product.imagenes && product.imagenes.length > 0) ? product.imagenes[0] : (product.imagen_principal || product.imagen_url || '/api/placeholder/300/300')}
          alt={product.nombre}
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-115"
        />
        
        {/* Enhanced Overlay Actions */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            className="p-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl hover:bg-white transition-all duration-300 border border-white/20"
            onClick={(e) => {
              console.log('🔥 VIEW DETAILS BUTTON CLICKED!');
              console.log('🔥 Product:', product);
              console.log('🔥 onViewDetails function:', onViewDetails);
              e.stopPropagation();
              if (onViewDetails) {
                console.log('🔥 Calling onViewDetails...');
                onViewDetails(product);
              } else {
                console.log('❌ onViewDetails is null/undefined!');
              }
            }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Eye className="w-6 h-6 text-gray-700" />
          </motion.button>
          
          <motion.button
            className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl shadow-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
            onClick={(e) => {
              console.log('🔥 ADD TO CART BUTTON CLICKED!');
              console.log('🔥 Product:', product);
              console.log('🔥 onAddToCart function:', onAddToCart);
              e.stopPropagation();
              if (onAddToCart) {
                console.log('🔥 Calling onAddToCart...');
                onAddToCart(product);
              } else {
                console.log('❌ onAddToCart is null/undefined!');
              }
            }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ShoppingCart className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>

      {/* Enhanced Product Info */}
      <div className="p-6 space-y-4 relative z-10">
        {/* Enhanced Rating */}
        {product.rating && (
          <motion.div 
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <Star
                    className={cn(
                      "w-4 h-4 transition-colors",
                      i < Math.floor(product.rating!)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    )}
                  />
                </motion.div>
              ))}
            </div>
            <span className="text-sm text-gray-600 font-medium">
              ({product.reviews || 0})
            </span>
          </motion.div>
        )}

        {/* Enhanced Product Name */}
        <motion.h3 
          className="font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {product.nombre}
        </motion.h3>

        {/* Enhanced Description */}
        {product.descripcion && (
          <motion.p 
            className="text-sm text-gray-600 line-clamp-2 leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {product.descripcion}
          </motion.p>
        )}

        {/* Enhanced Price */}
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ${discountedPrice.toLocaleString()}
          </span>
          {product.discount && (
            <span className="text-sm text-gray-500 line-through font-medium">
              ${product.precio_unitario.toLocaleString()}
            </span>
          )}
        </motion.div>

        {/* Enhanced Quick Add Button */}
        <motion.button
          className="w-full py-3.5 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white rounded-2xl font-semibold hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-2xl relative overflow-hidden group/btn"
          onClick={(e) => {
            console.log('🔥 BOTTOM ADD TO CART BUTTON CLICKED!');
            console.log('🔥 Product:', product);
            console.log('🔥 onAddToCart function:', onAddToCart);
            e.stopPropagation();
            if (onAddToCart) {
              console.log('🔥 Calling onAddToCart from bottom button...');
              onAddToCart(product);
            } else {
              console.log('❌ onAddToCart is null/undefined in bottom button!');
              try {
                addSaleFromProduct({
                  codigo_producto: product.codigo_producto,
                  nombre: product.nombre,
                  precio_unitario: product.precio_unitario,
                }, 1, 'Directa');
              } catch (err) {
                console.error('Error registrando venta desde ProductCard:', err);
              }
            }
          }}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <span className="relative z-10">Agregar al Carrito</span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </div>

      {/* Enhanced Magic UI Glow Effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none blur-xl" />
      
      {/* Floating Particles Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-0 group-hover:opacity-60"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + i * 20}%`,
            }}
            animate={isHovered ? {
              y: [-20, -40, -20],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};
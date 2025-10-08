import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HeroSection } from '@/components/ui/HeroSection';
import { ProductGrid } from '@/components/ui/ProductGrid';
import ProductCarousel from '@/components/ui/ProductCarousel';
import { ProductDetailModal } from '@/components/ui/ProductDetailModal';
import { CheckoutModal } from '@/components/ui/CheckoutModal';
import { useLocalProducts } from '@/hooks/useLocalProducts';
import { useCartStore } from '@/shared/stores/cartStore';
import { useSalesStore } from '@/shared/stores/salesStore';
import { useCheckout } from '@/contexts/CheckoutContext';
import { toast } from 'react-toastify';
import { Product, Size, Color } from '@/services/api/types';
import { 
  ShoppingCart, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Award, 
  Heart,
  Star,
  Shield,
  Truck,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

interface Product {
  codigo_producto: string;
  nombre: string;
  precio_unitario: number;
  imagen_url?: string;
  imagen_principal?: string;
  descripcion?: string;
  rating?: number;
  reviews?: number;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

const Landing = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: products = [], isLoading } = useLocalProducts();
  const { items, getTotalItems, addItem } = useCartStore();
  const { isCheckoutOpen, openCheckout, closeCheckout } = useCheckout();
  const { addSaleFromProduct } = useSalesStore();

  // Debug effect to track modal state changes
  useEffect(() => {
    console.log('🔍 Landing state changed:');
    console.log('  - isModalOpen:', isModalOpen);
    console.log('  - selectedProduct:', selectedProduct);
    console.log('  - selectedProduct exists:', !!selectedProduct);
  }, [isModalOpen, selectedProduct]);
  console.log('🔍 Landing - products:', products);
  console.log('🔍 Landing - isLoading:', isLoading);
  console.log('🛒 Cart items:', items);
  console.log('🛒 Total items:', getTotalItems());

  // Enhance products with additional properties for demo
  const enhancedProducts = products.map((product: any, index: number) => ({
    ...product,
    rating: 4.2 + (index % 10) * 0.1,
    reviews: 50 + (index % 100),
    discount: index % 4 === 0 ? 15 + (index % 3) * 5 : undefined,
    isNew: index % 5 === 0,
    isFeatured: index % 3 === 0,
  }));

  // Asegurar que siempre tengamos productos para mostrar en cada sección
  const featuredProducts = enhancedProducts.filter((p: Product) => p.isFeatured).slice(0, 8);
  // Si no hay suficientes productos destacados, tomar los primeros 8
  const finalFeaturedProducts = featuredProducts.length >= 4 ? featuredProducts : enhancedProducts.slice(0, 8);
  
  const newProducts = enhancedProducts.filter((p: Product) => p.isNew).slice(0, 4);
  // Si no hay suficientes productos nuevos, tomar los últimos 4
  const finalNewProducts = newProducts.length >= 2 ? newProducts : enhancedProducts.slice(-4);

  // Agregar useEffect para monitorear cambios en el estado del modal
  useEffect(() => {
    console.log('🔍 Modal state changed:');
    console.log('  - isModalOpen:', isModalOpen);
    console.log('  - selectedProduct:', selectedProduct);
  }, [isModalOpen, selectedProduct]);

  const handleViewDetails = (product: Product) => {
    console.log('🚀 handleViewDetails called with product:', product);
    console.log('🚀 Setting selectedProduct and opening modal...');
    setSelectedProduct(product);
    setIsModalOpen(true);
    console.log('🚀 Modal should be opening now!');
  };

  const handleAddToCart = (product: Product) => {
    console.log('🛒 handleAddToCart called with product:', product);
    // Crear objetos de talla y color por defecto usando las interfaces correctas
    const defaultSize: Size = {
      codigo_talla: 'M',
      nombre: 'Mediano',
      descripcion: 'Talla por defecto',
      estado: true
    };
    
    const defaultColor: Color = {
      codigo_color: 'NEGRO',
      nombre: 'Negro',
      codigo_hex: '#000000',
      estado: true
    };
    
    console.log('🛒 Adding item to cart...');
    // Usar addItem del store del carrito
    addItem(product, defaultSize, defaultColor, 1);

    // Registrar venta básica en el store de ventas
    try {
      const sale = addSaleFromProduct({
        codigo_producto: product.codigo_producto,
        nombre: product.nombre,
        precio_unitario: product.precio_unitario,
      }, 1, 'Directa');
      console.log('✅ Venta registrada:', sale);
    } catch (e) {
      console.error('❌ Error registrando venta:', e);
    }
    
    console.log('🛒 Showing toast notification...');
    // Mostrar notificación de éxito
    toast.success(
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
          <ShoppingCart className="w-8 h-8 text-white" />
        </div>
        <div>
          <p className="font-semibold text-gray-800">¡Producto agregado!</p>
          <p className="text-sm text-gray-600">
            {product.nombre} agregado al carrito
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
    console.log('🛒 handleAddToCart completed!');
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div 
      className="min-h-screen relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Magical Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Simple Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
        
        {/* Reduced Floating Orbs - Only 5 instead of 15 */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`floating-orb-${i}`}
            className="absolute rounded-full bg-gradient-to-r from-white/10 to-purple-300/20 backdrop-blur-sm"
            style={{
              width: `${80 + i * 30}px`,
              height: `${80 + i * 30}px`,
              left: `${20 + i * 20}%`,
              top: `${20 + i * 15}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1,
            }}
          />
        ))}
        
        {/* Reduced Sparkles - Only 10 instead of 50 */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${10 + i * 10}%`,
              top: `${10 + i * 8}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Gradient Overlay for Content Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 backdrop-blur-[1px]">
      {/* Enhanced Hero Section with Scroll Effects */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <HeroSection 
          onShopNow={scrollToProducts}
          onExplore={scrollToProducts}
        />
      </motion.div>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <div className="space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">10K+</div>
              <div className="text-gray-600">Productos</div>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">50K+</div>
              <div className="text-gray-600">Clientes</div>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">4.9</div>
              <div className="text-gray-600">Rating</div>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-pink-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">100+</div>
              <div className="text-gray-600">Marcas</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <ProductCarousel
        products={finalFeaturedProducts}
        title="Productos Destacados"
        subtitle="Descubre nuestra selección especial de productos más populares y tendencias de temporada"
        onAddToCart={handleAddToCart}
        onViewDetails={handleViewDetails}
        autoplay={true}
        className="bg-gray-50"
      />

      {/* Enhanced Featured Products Section */}
      <motion.section 
        id="products" 
        className="py-20 bg-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-100/20 to-pink-100/20 blur-3xl" />
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-300/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-6"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Todos los Productos
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Explora nuestra colección completa de productos de moda con los mejores diseños
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ProductGrid
              products={enhancedProducts}
              isLoading={isLoading}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
              columns={4}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced New Arrivals Carousel */}
      {finalNewProducts.length > 0 && (
        <motion.section
          className="py-20 bg-gradient-to-r from-gray-50 to-slate-100 relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated Background Elements */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            animate={{ 
              background: [
                "linear-gradient(45deg, rgba(147, 51, 234, 0.05) 0%, rgba(219, 39, 119, 0.05) 100%)",
                "linear-gradient(45deg, rgba(219, 39, 119, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)",
                "linear-gradient(45deg, rgba(59, 130, 246, 0.05) 0%, rgba(147, 51, 234, 0.05) 100%)"
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ProductCarousel
              products={finalNewProducts}
              title="Nuevos Productos"
              subtitle="Las últimas incorporaciones a nuestra colección de moda"
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
              autoplay={false}
              className="bg-gradient-to-br from-purple-50 to-pink-50"
            />
          </motion.div>
        </motion.section>
      )}

      {/* Enhanced CTA Section */}
      <motion.section 
        className="py-24 bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 text-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated Background Elements */}
        <motion.div 
          className="absolute inset-0"
          animate={{ 
            background: [
              "radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(219, 39, 119, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating Elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`floating-element-${i}`}
            className="absolute w-4 h-4 bg-white/20 rounded-full"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.h2 
              className="text-6xl font-bold mb-8 bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              ¿Listo para renovar tu estilo?
            </motion.h2>
            <motion.p 
              className="text-2xl mb-12 text-gray-200 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Únete a miles de clientes satisfechos y descubre la moda que te define con Nova
            </motion.p>
            <motion.button
              onClick={scrollToProducts}
              className="px-12 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl text-xl hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-2xl hover:shadow-pink-500/25 relative overflow-hidden group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Explorar Productos
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* About Us Section */}
      <AboutUsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => {
          console.log('🔴 Modal onClose called');
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={closeCheckout}
      />
      </div>

      {/* Enhanced Floating Cart Button */}
      {getTotalItems() > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ 
            scale: 1,
            boxShadow: [
              "0 10px 30px rgba(147, 51, 234, 0.3)",
              "0 10px 30px rgba(219, 39, 119, 0.3)",
              "0 10px 30px rgba(147, 51, 234, 0.3)"
            ]
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={openCheckout}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 group z-30 flex items-center gap-3"
          transition={{ 
            boxShadow: { duration: 2, repeat: Infinity },
            scale: { type: "spring", stiffness: 400, damping: 17 }
          }}
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            <motion.span
              className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
            >
              {getTotalItems()}
            </motion.span>
          </div>
          <span className="font-bold hidden sm:block">Ver Carrito</span>
          
          {/* Pulse Effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-75 group-hover:animate-ping" />
        </motion.button>
      )}
    </motion.div>
  );
};

// About Us Section Component
const AboutUsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Sobre Nosotros
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Somos Nova, tu destino para la moda más exclusiva y tendencias únicas. 
              Desde 2020, hemos estado redefiniendo el estilo con tecnología avanzada.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: <Users className="w-8 h-8" />,
              title: "50K+ Clientes",
              description: "Clientes satisfechos en todo el mundo",
              color: "from-blue-500 to-cyan-500"
            },
            {
              icon: <Award className="w-8 h-8" />,
              title: "Calidad Premium",
              description: "Productos de la más alta calidad",
              color: "from-purple-500 to-pink-500"
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: "Compra Segura",
              description: "Transacciones 100% seguras",
              color: "from-green-500 to-emerald-500"
            },
            {
              icon: <Truck className="w-8 h-8" />,
              title: "Envío Rápido",
              description: "Entrega en 24-48 horas",
              color: "from-orange-500 to-red-500"
            }
          ].map((feature, index) => (
            <motion.div
              key={`feature-${feature.title.replace(/\s+/g, '-').toLowerCase()}`}
              variants={itemVariants}
              className="group"
            >
              <div className="relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
                <div className={`inline-flex p-4 bg-gradient-to-r ${feature.color} text-white rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Nuestra Misión</h3>
            <p className="text-xl leading-relaxed max-w-4xl mx-auto">
              Democratizar la moda de alta calidad, haciendo que el estilo exclusivo sea accesible para todos. 
              Creemos que cada persona merece sentirse increíble con lo que lleva puesto.
            </p>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const rightItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-900 to-purple-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-6">
              Contáctanos
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              ¿Tienes preguntas? Estamos aquí para ayudarte. Ponte en contacto con nosotros.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-6">
              {[
                {
                  icon: <Phone className="w-6 h-6" />,
                  title: "Teléfono",
                  info: "+57 300 123 4567",
                  color: "from-green-400 to-blue-400"
                },
                {
                  icon: <Mail className="w-6 h-6" />,
                  title: "Email",
                  info: "info@nova.com",
                  color: "from-purple-400 to-pink-400"
                },
                {
                  icon: <MapPin className="w-6 h-6" />,
                  title: "Dirección",
                  info: "Calle 123 #45-67, Bogotá, Colombia",
                  color: "from-orange-400 to-red-400"
                }
              ].map((contact, index) => (
                <motion.div
                  key={`contact-${contact.title.replace(/\s+/g, '-').toLowerCase()}`}
                  variants={itemVariants}
                  className="flex items-center space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all duration-300"
                >
                  <div className={`p-3 bg-gradient-to-r ${contact.color} rounded-xl`}>
                    {contact.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{contact.title}</h3>
                    <p className="text-gray-300">{contact.info}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Media */}
            <motion.div variants={itemVariants} className="pt-8">
              <h3 className="text-2xl font-bold mb-6">Síguenos</h3>
              <div className="flex space-x-4">
                {[
                  { icon: <Instagram className="w-6 h-6" />, color: "from-pink-500 to-purple-500", name: "instagram" },
                  { icon: <Facebook className="w-6 h-6" />, color: "from-blue-600 to-blue-400", name: "facebook" },
                  { icon: <Twitter className="w-6 h-6" />, color: "from-blue-400 to-cyan-400", name: "twitter" }
                ].map((social, index) => (
                  <motion.button
                    key={`social-${social.name}`}
                    className={`p-4 bg-gradient-to-r ${social.color} rounded-xl hover:scale-110 transition-transform duration-300`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social.icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={rightItemVariants} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6">Envíanos un mensaje</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <motion.input
                  variants={rightItemVariants}
                  type="text"
                  placeholder="Nombre"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300"
                />
                <motion.input
                  variants={rightItemVariants}
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300"
                />
              </div>
              <motion.input
                variants={rightItemVariants}
                type="text"
                placeholder="Asunto"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300"
              />
              <motion.textarea
                variants={rightItemVariants}
                rows={5}
                placeholder="Mensaje"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 resize-none"
              ></motion.textarea>
              <motion.button
                variants={rightItemVariants}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Enviar Mensaje
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Landing;

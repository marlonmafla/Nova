import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPlus, 
  FaSearch, 
  FaFilter, 
  FaSort, 
  FaTh, 
  FaList, 
  FaTags,
  FaChartLine,
  FaStar,
  FaCrown,
  FaShieldAlt,
  FaTimes,
  FaTshirt,
  FaShoePrints,
  FaGem,
  FaGlobe
} from 'react-icons/fa';
import BrandCard from '../components/BrandCard';
import { IBrandModel } from '../models/IBrandModel';
import BrandFormAdvanced from '../components/forms/BrandFormAdvanced';
import LoadingOverlay from '../../../../shared/components/ui/LoadingOverlay';

const BrandsPageModern: React.FC = () => {
  const [brands, setBrands] = useState<IBrandModel[]>([]);
  const [filteredBrands, setFilteredBrands] = useState<IBrandModel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'activo' | 'inactivo'>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | 'ropa' | 'calzado' | 'accesorios' | 'deportiva' | 'formal' | 'casual' | 'lujo' | 'infantil'>('all');
  const [filterSegment, setFilterSegment] = useState<'all' | 'premium' | 'medio' | 'economico' | 'lujo'>('all');
  const [filterGender, setFilterGender] = useState<'all' | 'masculino' | 'femenino' | 'unisex' | 'infantil'>('all');
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterSpecial, setFilterSpecial] = useState<'all' | 'premium' | 'exclusive' | 'popular'>('all');
  const [sortBy, setSortBy] = useState<'nombre' | 'fecha_creacion' | 'productos_count' | 'año_fundacion'>('nombre');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showForm, setShowForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<IBrandModel | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - En producción esto vendría de una API
  useEffect(() => {
    const mockBrands: IBrandModel[] = [
      {
        id: '1',
        codigo_marca: 'NIKE001',
        nombre: 'Nike',
        descripcion: 'Marca líder mundial en calzado deportivo y ropa atlética',
        estado: 'activo',
        fecha_creacion: '2024-01-15',
        productos_count: 156,
        pais_origen: 'Estados Unidos',
        año_fundacion: 1964,
        sitio_web: 'https://www.nike.com',
        email_contacto: 'info@nike.com',
        categoria_principal: 'deportiva',
        segmento_mercado: 'premium',
        genero_objetivo: 'unisex',
        rango_edad: 'todos',
        color_primario: '#000000',
        color_secundario: '#FFFFFF',
        es_premium: true,
        es_popular: true,
        descuento_maximo: 30,
        redes_sociales: {
          instagram: 'https://instagram.com/nike',
          facebook: 'https://facebook.com/nike',
          twitter: 'https://twitter.com/nike'
        },
        tags: ['deportiva', 'running', 'basketball', 'lifestyle']
      },
      {
        id: '2',
        codigo_marca: 'ADID001',
        nombre: 'Adidas',
        descripcion: 'Marca alemana de artículos deportivos y ropa casual',
        estado: 'activo',
        fecha_creacion: '2024-01-10',
        productos_count: 142,
        pais_origen: 'Alemania',
        año_fundacion: 1949,
        sitio_web: 'https://www.adidas.com',
        categoria_principal: 'deportiva',
        segmento_mercado: 'premium',
        genero_objetivo: 'unisex',
        rango_edad: 'todos',
        color_primario: '#000000',
        color_secundario: '#FFFFFF',
        es_premium: true,
        es_popular: true,
        descuento_maximo: 25,
        redes_sociales: {
          instagram: 'https://instagram.com/adidas',
          facebook: 'https://facebook.com/adidas'
        },
        tags: ['deportiva', 'fútbol', 'running', 'originals']
      },
      {
        id: '3',
        codigo_marca: 'ZARA001',
        nombre: 'Zara',
        descripcion: 'Cadena española de tiendas de ropa de moda rápida',
        estado: 'activo',
        fecha_creacion: '2024-01-05',
        productos_count: 89,
        pais_origen: 'España',
        año_fundacion: 1975,
        sitio_web: 'https://www.zara.com',
        categoria_principal: 'ropa',
        segmento_mercado: 'medio',
        genero_objetivo: 'unisex',
        rango_edad: 'adulto',
        color_primario: '#000000',
        color_secundario: '#FFFFFF',
        es_popular: true,
        descuento_maximo: 50,
        tags: ['moda', 'tendencias', 'casual', 'formal']
      },
      {
        id: '4',
        codigo_marca: 'GCCI001',
        nombre: 'Gucci',
        descripcion: 'Casa de moda italiana de lujo',
        estado: 'activo',
        fecha_creacion: '2024-01-01',
        productos_count: 45,
        pais_origen: 'Italia',
        año_fundacion: 1921,
        sitio_web: 'https://www.gucci.com',
        categoria_principal: 'lujo',
        segmento_mercado: 'lujo',
        genero_objetivo: 'unisex',
        rango_edad: 'adulto',
        color_primario: '#006341',
        color_secundario: '#C8102E',
        es_premium: true,
        es_exclusiva: true,
        descuento_maximo: 10,
        comision_venta: 15,
        redes_sociales: {
          instagram: 'https://instagram.com/gucci',
          facebook: 'https://facebook.com/gucci'
        },
        tags: ['lujo', 'alta costura', 'accesorios', 'exclusivo']
      },
      {
        id: '5',
        codigo_marca: 'CONV001',
        nombre: 'Converse',
        descripcion: 'Marca americana de calzado casual y deportivo',
        estado: 'activo',
        fecha_creacion: '2023-12-20',
        productos_count: 67,
        pais_origen: 'Estados Unidos',
        año_fundacion: 1908,
        sitio_web: 'https://www.converse.com',
        categoria_principal: 'calzado',
        segmento_mercado: 'medio',
        genero_objetivo: 'unisex',
        rango_edad: 'juvenil',
        color_primario: '#000000',
        color_secundario: '#FFFFFF',
        es_popular: true,
        descuento_maximo: 40,
        tags: ['casual', 'urbano', 'clásico', 'juvenil']
      },
      {
        id: '6',
        codigo_marca: 'PUMA001',
        nombre: 'Puma',
        descripcion: 'Marca alemana de artículos deportivos',
        estado: 'inactivo',
        fecha_creacion: '2023-12-15',
        productos_count: 23,
        pais_origen: 'Alemania',
        año_fundacion: 1948,
        sitio_web: 'https://www.puma.com',
        categoria_principal: 'deportiva',
        segmento_mercado: 'medio',
        genero_objetivo: 'unisex',
        rango_edad: 'todos',
        color_primario: '#000000',
        color_secundario: '#FFFFFF',
        descuento_maximo: 35,
        tags: ['deportiva', 'lifestyle', 'fútbol']
      }
    ];
    setBrands(mockBrands);
    setFilteredBrands(mockBrands);
  }, []);

  // Limpieza de marcas mock para dejar la lista vacía
  useEffect(() => {
    setBrands([]);
    setFilteredBrands([]);
  }, []);

  // Obtener países únicos para el filtro
  const uniqueCountries = Array.from(new Set(brands.map(brand => brand.pais_origen).filter(Boolean)));

  // Filtrar y ordenar marcas
  useEffect(() => {
    let filtered = brands.filter(brand => {
      const matchesSearch = brand.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (brand.descripcion?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                           (brand.codigo_marca?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                           (brand.pais_origen?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
      const matchesStatus = filterStatus === 'all' || brand.estado === filterStatus;
      const matchesCategory = filterCategory === 'all' || brand.categoria_principal === filterCategory;
      const matchesSegment = filterSegment === 'all' || brand.segmento_mercado === filterSegment;
      const matchesGender = filterGender === 'all' || brand.genero_objetivo === filterGender;
      const matchesCountry = filterCountry === 'all' || brand.pais_origen === filterCountry;
      const matchesSpecial = filterSpecial === 'all' || 
        (filterSpecial === 'premium' && brand.es_premium) ||
        (filterSpecial === 'exclusive' && brand.es_exclusiva) ||
        (filterSpecial === 'popular' && brand.es_popular);
      
      return matchesSearch && matchesStatus && matchesCategory && matchesSegment && 
             matchesGender && matchesCountry && matchesSpecial;
    });

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'nombre':
          return a.nombre.localeCompare(b.nombre);
        case 'fecha_creacion':
          return new Date(b.fecha_creacion || '').getTime() - new Date(a.fecha_creacion || '').getTime();
        case 'productos_count':
          return (b.productos_count || 0) - (a.productos_count || 0);
        case 'año_fundacion':
          return (b.año_fundacion || 0) - (a.año_fundacion || 0);
        default:
          return 0;
      }
    });

    setFilteredBrands(filtered);
  }, [brands, searchTerm, filterStatus, filterCategory, filterSegment, filterGender, filterCountry, filterSpecial, sortBy]);

  const handleAddBrand = () => {
    setSelectedBrand(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const handleEditBrand = async (id: string) => {
    setIsLoading(true);
    // Simular carga
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const brand = brands.find(b => b.id === id);
    if (brand) {
      setSelectedBrand(brand);
      setIsEditing(true);
      setShowForm(true);
    }
    setIsLoading(false);
  };

  const handleViewBrand = async (id: string) => {
    setIsLoading(true);
    // Simular carga
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const brand = brands.find(b => b.id === id);
    if (brand) {
      setSelectedBrand(brand);
      setShowViewModal(true);
    }
    setIsLoading(false);
  };

  const handleDeleteBrand = async (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta marca?')) {
      setIsLoading(true);
      // Simular carga
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setBrands(prev => prev.filter(b => b.id !== id));
      setIsLoading(false);
    }
  };

  const stats = {
    total: brands.length,
    active: brands.filter(b => b.estado === 'activo').length,
    inactive: brands.filter(b => b.estado === 'inactivo').length,
    premium: brands.filter(b => b.es_premium).length,
    popular: brands.filter(b => b.es_popular).length,
    exclusive: brands.filter(b => b.es_exclusiva).length,
    totalProducts: brands.reduce((sum, b) => sum + (b.productos_count || 0), 0),
    byCategory: {
      ropa: brands.filter(b => b.categoria_principal === 'ropa').length,
      calzado: brands.filter(b => b.categoria_principal === 'calzado').length,
      accesorios: brands.filter(b => b.categoria_principal === 'accesorios').length,
      deportiva: brands.filter(b => b.categoria_principal === 'deportiva').length,
      lujo: brands.filter(b => b.categoria_principal === 'lujo').length
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Gestión de Marcas
              </h1>
              <p className="text-slate-600 mt-2">
                Administra las marcas y proveedores de tu tienda
              </p>
            </div>
            
            <motion.button
              onClick={handleAddBrand}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-fuchsia-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus />
              Nueva Marca
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8"
        >
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Marcas</p>
                <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                <FaTags className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Marcas Activas</p>
                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                <FaChartLine className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Premium</p>
                <p className="text-3xl font-bold text-purple-600">{stats.premium}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl">
                <FaCrown className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Populares</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.popular}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-xl">
                <FaStar className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Exclusivas</p>
                <p className="text-3xl font-bold text-fuchsia-600">{stats.exclusive}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-fuchsia-500 to-pink-500 rounded-xl">
                <FaShieldAlt className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Productos</p>
                <p className="text-3xl font-bold text-indigo-600">{stats.totalProducts}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl">
                <FaChartLine className="text-white text-xl" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-slate-200/50 mb-8"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar marcas..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
                  />
                </div>

                {/* Filter by Status */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as 'all' | 'activo' | 'inactivo')}
                  className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
                >
                  <option value="all">Todos los estados</option>
                  <option value="activo">Activos</option>
                  <option value="inactivo">Inactivos</option>
                </select>

                {/* Filter by Category */}
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value as any)}
                  className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
                >
                  <option value="all">Todas las categorías</option>
                  <option value="ropa">Ropa</option>
                  <option value="calzado">Calzado</option>
                  <option value="accesorios">Accesorios</option>
                  <option value="deportiva">Deportiva</option>
                  <option value="formal">Formal</option>
                  <option value="casual">Casual</option>
                  <option value="lujo">Lujo</option>
                  <option value="infantil">Infantil</option>
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
                >
                  <option value="nombre">Ordenar por Nombre</option>
                  <option value="fecha_creacion">Ordenar por Fecha</option>
                  <option value="productos_count">Ordenar por Productos</option>
                  <option value="año_fundacion">Ordenar por Fundación</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex gap-2 bg-slate-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === 'grid' 
                      ? 'bg-fuchsia-500 text-white shadow-lg' 
                      : 'text-slate-600 hover:bg-white/70'
                  }`}
                >
                  <FaTh />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === 'list' 
                      ? 'bg-fuchsia-500 text-white shadow-lg' 
                      : 'text-slate-600 hover:bg-white/70'
                  }`}
                >
                  <FaList />
                </button>
              </div>
            </div>

            {/* Additional Filters Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Filter by Segment */}
              <select
                value={filterSegment}
                onChange={(e) => setFilterSegment(e.target.value as any)}
                className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
              >
                <option value="all">Todos los segmentos</option>
                <option value="lujo">Lujo</option>
                <option value="premium">Premium</option>
                <option value="medio">Medio</option>
                <option value="economico">Económico</option>
              </select>

              {/* Filter by Country */}
              <select
                value={filterCountry}
                onChange={(e) => setFilterCountry(e.target.value)}
                className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
              >
                <option value="all">Todos los países</option>
                {uniqueCountries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>

              {/* Filter by Special */}
              <select
                value={filterSpecial}
                onChange={(e) => setFilterSpecial(e.target.value as any)}
                className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/70 backdrop-blur-sm text-slate-900"
              >
                <option value="all">Características especiales</option>
                <option value="premium">Solo Premium</option>
                <option value="exclusive">Solo Exclusivas</option>
                <option value="popular">Solo Populares</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Brands Grid/List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filteredBrands.length === 0 ? (
            <div className="text-center py-12">
              <FaTags className="text-6xl text-gray-300 dark:text-purple-300/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-purple-200 mb-2">
                No se encontraron marcas
              </h3>
              <p className="text-gray-500 dark:text-purple-300">
                {searchTerm || filterStatus !== 'all' || filterCategory !== 'all' || filterSegment !== 'all' || filterCountry !== 'all' || filterSpecial !== 'all'
                  ? 'Intenta ajustar los filtros de búsqueda' 
                  : 'Comienza creando tu primera marca'
                }
              </p>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {filteredBrands.map((brand, index) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <BrandCard
                    brand={brand}
                    onView={handleViewBrand}
                    onEdit={handleEditBrand}
                    onDelete={handleDeleteBrand}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* View Brand Modal */}
      <AnimatePresence>
        {showViewModal && selectedBrand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-4xl max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {selectedBrand.logo ? (
                      <img
                        src={selectedBrand.logo}
                        alt={selectedBrand.nombre}
                        className="w-16 h-16 rounded-xl object-cover border-2 border-white/30"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">
                        {selectedBrand.nombre.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h2 className="text-2xl font-bold">{selectedBrand.nombre}</h2>
                      <p className="text-white/80">{selectedBrand.codigo_marca}</p>
                      {selectedBrand.pais_origen && (
                        <p className="text-white/80 flex items-center gap-1">
                          <FaGlobe className="text-sm" />
                          {selectedBrand.pais_origen} • {selectedBrand.año_fundacion}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <FaTimes className="text-xl" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Descripción</h3>
                  <p className="text-slate-600">
                    {selectedBrand.descripcion || 'Sin descripción'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-3">Información General</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Estado:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          selectedBrand.estado === 'activo' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {selectedBrand.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Categoría:</span>
                        <span className="font-semibold text-slate-900 capitalize">{selectedBrand.categoria_principal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Segmento:</span>
                        <span className="font-semibold text-slate-900 capitalize">{selectedBrand.segmento_mercado}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Productos:</span>
                        <span className="font-bold text-fuchsia-600">{selectedBrand.productos_count || 0}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-800 mb-3">Contacto</h4>
                    <div className="space-y-2 text-sm">
                      {selectedBrand.sitio_web && (
                        <div className="flex items-center gap-2">
                          <FaGlobe className="text-slate-400" />
                          <a href={selectedBrand.sitio_web} target="_blank" rel="noopener noreferrer" className="text-fuchsia-600 hover:underline">
                            Sitio Web
                          </a>
                        </div>
                      )}
                      {selectedBrand.email_contacto && (
                        <div className="flex items-center gap-2">
                          <FaEnvelope className="text-slate-400" />
                          <a href={`mailto:${selectedBrand.email_contacto}`} className="text-fuchsia-600 hover:underline">
                            {selectedBrand.email_contacto}
                          </a>
                        </div>
                      )}
                      {selectedBrand.telefono_contacto && (
                        <div className="flex items-center gap-2">
                          <FaPhone className="text-slate-400" />
                          <span className="text-slate-900">{selectedBrand.telefono_contacto}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {selectedBrand.tags && selectedBrand.tags.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Etiquetas</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedBrand.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-fuchsia-100 to-purple-100 text-fuchsia-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal para agregar/editar marca */}
      {showForm && (
        <BrandFormAdvanced
          brand={isEditing ? selectedBrand : undefined}
          onSubmit={(brand) => {
            // Normalizar y persistir en estado local
            const now = new Date();

            if (isEditing && selectedBrand) {
              const updated: IBrandModel = {
                ...selectedBrand,
                ...brand,
                id: selectedBrand.id,
                fecha_actualizacion: now.toISOString().slice(0, 10),
              };
              setBrands(prev => prev.map(b => (b.id === selectedBrand.id ? updated : b)));
            } else {
              const newBrand: IBrandModel = {
                ...brand,
                id: String(Date.now()),
                fecha_creacion: now.toISOString().slice(0, 10),
                productos_count: brand.productos_count ?? 0,
              };
              setBrands(prev => [...prev, newBrand]);
            }

            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
          isEditing={isEditing}
        />
      )}

      {/* Loading Overlay */}
      <LoadingOverlay 
        isVisible={isLoading} 
        message="Procesando marcas..." 
      />
    </div>
  );
};

export default BrandsPageModern;

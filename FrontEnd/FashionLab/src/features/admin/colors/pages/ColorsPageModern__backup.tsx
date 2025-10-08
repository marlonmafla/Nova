import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPlus, 
  FaSearch, 
  FaFilter, 
  FaSort, 
  FaTh, 
  FaList, 
  FaPalette,
  FaChartLine,
  FaStar,
  FaTimes,
  FaEye,
  FaEdit,
  FaTrash,
  FaChevronDown,
  FaHeart,
  FaRainbow,
  FaGem,
  FaInfoCircle,
  FaLeaf,
  FaTag,
  FaTags
} from 'react-icons/fa';
import ColorCard from '../components/ColorCard';
import { IColorModel } from '../models/IColorModel';
import ColorFormAdvanced from '../components/forms/ColorFormAdvanced';
import LoadingOverlay from '../../../../shared/components/ui/LoadingOverlay';

const ColorsPageModern: React.FC = () => {
  const [colors, setColors] = useState<IColorModel[]>([]);
  const [filteredColors, setFilteredColors] = useState<IColorModel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'activo' | 'inactivo'>('all');
  const [filterSeason, setFilterSeason] = useState<'all' | 'primavera' | 'verano' | 'otoño' | 'invierno' | 'todo_año'>('all');
  const [filterType, setFilterType] = useState<'all' | 'basico' | 'tendencia' | 'clasico' | 'especial'>('all');
  const [sortBy, setSortBy] = useState<'nombre' | 'fecha_creacion' | 'productos_count' | 'popularidad'>('nombre');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'palette'>('grid');
  const [showForm, setShowForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedColor, setSelectedColor] = useState<IColorModel | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [favoriteColors, setFavoriteColors] = useState<string[]>([]);

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockColors: IColorModel[] = [
      {
        id: '1',
        codigo_color: 'COL001',
        nombre: 'Azul Océano',
        valor_hex: '#0077BE',
        valor_rgb: '0, 119, 190',
        descripcion: 'Un azul profundo inspirado en el océano',
        temporada: 'verano',
        tipo_color: 'basico',
        estado: 'activo',
        es_popular: true,
        productos_count: 15,
        fecha_creacion: '2024-01-15',
        fecha_actualizacion: '2024-01-15',
        tags: ['océano', 'fresco', 'verano'],
        brillo: 'brillante'
      },
      {
        id: '2',
        codigo_color: 'COL002',
        nombre: 'Rosa Pastel',
        valor_hex: '#FFB6C1',
        valor_rgb: '255, 182, 193',
        descripcion: 'Un rosa suave y delicado',
        temporada: 'primavera',
        tipo_color: 'tendencia',
        estado: 'activo',
        es_popular: false,
        productos_count: 8,
        fecha_creacion: '2024-02-10',
        fecha_actualizacion: '2024-02-10',
        tags: ['pastel', 'suave', 'primavera'],
        brillo: 'mate'
      },
      {
        id: '3',
        codigo_color: 'COL003',
        nombre: 'Verde Esmeralda',
        valor_hex: '#50C878',
        valor_rgb: '80, 200, 120',
        descripcion: 'Un verde vibrante como las esmeraldas',
        temporada: 'todo_año',
        tipo_color: 'especial',
        estado: 'activo',
        es_popular: true,
        productos_count: 22,
        fecha_creacion: '2024-01-20',
        fecha_actualizacion: '2024-01-20',
        tags: ['esmeralda', 'vibrante', 'lujo'],
        brillo: 'metalico'
      },
      {
        id: '4',
        codigo_color: 'COL004',
        nombre: 'Dorado Imperial',
        valor_hex: '#FFD700',
        valor_rgb: '255, 215, 0',
        descripcion: 'Un dorado elegante y sofisticado',
        temporada: 'invierno',
        tipo_color: 'clasico',
        estado: 'activo',
        es_popular: true,
        productos_count: 18,
        fecha_creacion: '2024-01-25',
        fecha_actualizacion: '2024-01-25',
        tags: ['dorado', 'elegante', 'lujo'],
        brillo: 'metalico'
      },
      {
        id: '5',
        codigo_color: 'COL005',
        nombre: 'Púrpura Real',
        valor_hex: '#6A0DAD',
        valor_rgb: '106, 13, 173',
        descripcion: 'Un púrpura profundo y majestuoso',
        temporada: 'otoño',
        tipo_color: 'clasico',
        estado: 'activo',
        es_popular: false,
        productos_count: 12,
        fecha_creacion: '2024-02-01',
        fecha_actualizacion: '2024-02-01',
        tags: ['púrpura', 'real', 'elegante'],
        brillo: 'brillante'
      },
      {
        id: '6',
        codigo_color: 'COL006',
        nombre: 'Coral Tropical',
        valor_hex: '#FF7F50',
        valor_rgb: '255, 127, 80',
        descripcion: 'Un coral cálido y tropical',
        temporada: 'verano',
        tipo_color: 'tendencia',
        estado: 'inactivo',
        es_popular: false,
        productos_count: 5,
        fecha_creacion: '2024-02-05',
        fecha_actualizacion: '2024-02-05',
        tags: ['coral', 'tropical', 'cálido'],
        brillo: 'mate'
      }
    ];
    setColors(mockColors);
  }, []);

  // Filter and sort logic
  useEffect(() => {
    let filtered = colors.filter(color => {
      const matchesSearch = color.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           color.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || color.estado === filterStatus;
      const matchesSeason = filterSeason === 'all' || color.temporada === filterSeason;
      const matchesType = filterType === 'all' || color.tipo_color === filterType;
      
      return matchesSearch && matchesStatus && matchesSeason && matchesType;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'nombre':
          return a.nombre.localeCompare(b.nombre);
        case 'fecha_creacion':
          return new Date(b.fecha_creacion || '').getTime() - new Date(a.fecha_creacion || '').getTime();
        case 'productos_count':
          return (b.productos_count || 0) - (a.productos_count || 0);
        case 'popularidad':
          return (b.es_popular ? 1 : 0) - (a.es_popular ? 1 : 0);
        default:
          return 0;
      }
    });

    setFilteredColors(filtered);
  }, [colors, searchTerm, filterStatus, filterSeason, filterType, sortBy]);

  // Estadísticas
  const stats = {
    total: colors.length,
    active: colors.filter(c => c.estado === 'activo').length,
    inactive: colors.filter(c => c.estado === 'inactivo').length,
    trending: colors.filter(c => c.tipo_color === 'tendencia').length,
    popular: colors.filter(c => c.es_popular).length,
    totalProducts: colors.reduce((sum, c) => sum + (c.productos_count || 0), 0),
  };

  const handleCreateColor = () => {
    setSelectedColor(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const handleEditColor = (color: IColorModel) => {
    setSelectedColor(color);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleViewColor = (color: IColorModel) => {
    setSelectedColor(color);
    setShowViewModal(true);
  };

  const handleDeleteColor = async (id: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setColors(prev => prev.filter(c => c.id !== id));
      setIsLoading(false);
    } catch (error) {
      console.error('Error deleting color:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
      <div className="p-6 space-y-8">
        {/* Header with Add Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-indigo-600/10 rounded-3xl blur-3xl" />
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                  <motion.div
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <FaPalette className="text-5xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent" />
                  </motion.div>
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                    Gestión de Colores
                  </h1>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
                  Administra tu paleta de colores con herramientas avanzadas de organización y visualización
                </p>
              </div>
              
              {/* Add Button in Header */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCreateColor}
                className="group relative px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white rounded-2xl font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 overflow-hidden flex items-center gap-3"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex items-center space-x-2">
                  <FaPlus className="text-lg" />
                  <span>Nuevo Color</span>
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Stats Cards with More Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {[
            { 
              label: 'Total Colores', 
              value: stats.total, 
              icon: FaPalette, 
              gradient: 'from-blue-500 to-cyan-500',
              description: 'Colores registrados'
            },
            { 
              label: 'Activos', 
              value: stats.active, 
              icon: FaStar, 
              gradient: 'from-green-500 to-emerald-500',
              description: 'En uso actualmente'
            },
            { 
              label: 'Inactivos', 
              value: stats.inactive, 
              icon: FaTimes, 
              gradient: 'from-red-500 to-pink-500',
              description: 'Fuera de uso'
            },
            { 
              label: 'Tendencia', 
              value: stats.trending, 
              icon: FaChartLine, 
              gradient: 'from-purple-500 to-violet-500',
              description: 'Colores de moda'
            },
            { 
              label: 'Populares', 
              value: stats.popular, 
              icon: FaHeart, 
              gradient: 'from-yellow-500 to-orange-500',
              description: 'Más utilizados'
            },
            { 
              label: 'En Productos', 
              value: stats.totalProducts, 
              icon: FaGem, 
              gradient: 'from-indigo-500 to-purple-500',
              description: 'Productos asociados'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20 dark:border-gray-700/20 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex flex-col items-center text-center">
                <div className={`p-3 bg-gradient-to-r ${stat.gradient} rounded-xl shadow-lg mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="text-white text-xl" />
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-1">{stat.label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20 dark:border-gray-700/20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-end">
            {/* Search */}
            <div className="lg:col-span-1">
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                <FaSearch className="inline mr-2" />
                Buscar Colores
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar por nombre o descripción..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-4 pl-12 rounded-2xl border-2 border-purple-200 dark:border-purple-700 focus:border-purple-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400" />
              </div>
            </div>

            {/* Filters */}
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                <FaFilter className="inline mr-2" />
                Estado
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full px-5 py-4 rounded-2xl border-2 border-purple-200 dark:border-purple-700 focus:border-purple-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
              >
                <option value="all">Todos los estados</option>
                <option value="activo">Activos</option>
                <option value="inactivo">Inactivos</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                <FaLeaf className="inline mr-2" />
                Temporada
              </label>
              <select
                value={filterSeason}
                onChange={(e) => setFilterSeason(e.target.value as any)}
                className="w-full px-5 py-4 rounded-2xl border-2 border-purple-200 dark:border-purple-700 focus:border-purple-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
              >
                <option value="all">Todas las temporadas</option>
                <option value="primavera">🌸 Primavera</option>
                <option value="verano">☀️ Verano</option>
                <option value="otoño">🍂 Otoño</option>
                <option value="invierno">❄️ Invierno</option>
                <option value="todo_año">🌍 Todo el año</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                <FaSort className="inline mr-2" />
                Ordenar
              </label>
              <div className="flex space-x-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="flex-1 px-4 py-4 rounded-2xl border-2 border-purple-200 dark:border-purple-700 focus:border-purple-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
                >
                  <option value="nombre">Nombre</option>
                  <option value="fecha_creacion">Fecha</option>
                  <option value="productos_count">Productos</option>
                  <option value="popularidad">Popularidad</option>
                </select>
                
                {/* Modo de vista con animaciones */}
                <div className="flex bg-gray-100 dark:bg-gray-700 rounded-2xl p-1">
                  {[
                    { mode: 'grid', icon: FaTh },
                    { mode: 'list', icon: FaList },
                    { mode: 'palette', icon: FaPalette }
                  ].map(({ mode, icon: Icon }) => (
                    <motion.button
                      key={mode}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setViewMode(mode as any)}
                      className={`p-3 rounded-xl transition-all duration-300 ${
                        viewMode === mode 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-600/50'
                      }`}
                    >
                      <Icon />
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Lista de colores con diseño dinámico */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* No colors found */}
          {filteredColors.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/20 dark:border-gray-700/20 max-w-md mx-auto">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-6"
                >
                  <FaPalette className="text-6xl text-gray-400 dark:text-gray-600 mx-auto" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-4">
                  {searchTerm || filterStatus !== 'all' || filterSeason !== 'all' || filterType !== 'all'
                    ? 'No se encontraron colores'
                    : 'No hay colores registrados'}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  {searchTerm || filterStatus !== 'all' || filterSeason !== 'all' || filterType !== 'all'
                    ? 'Intenta ajustar los filtros de búsqueda'
                    : 'Comienza creando tu primer color'}
                </p>
                {!searchTerm && filterStatus === 'all' && filterSeason === 'all' && filterType === 'all' && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCreateColor}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center gap-2 mx-auto"
                  >
                    <FaPlus />
                    Crear Primer Color
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}

          {/* Colors Grid */}
          {filteredColors.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {filteredColors.map((color, index) => (
                <motion.div
                  key={color.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ColorCard
                    color={color}
                    onEdit={() => handleEditColor(color)}
                    onDelete={() => handleDeleteColor(color.id)}
                    onView={() => handleViewColor(color)}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Modal para agregar/editar color */}
      {showForm && (
        <ColorFormAdvanced
          color={isEditing ? selectedColor : undefined}
          onSubmit={(colorData) => {
            if (isEditing) {
              // Lógica para actualizar color
              setColors(prev => prev.map(c => 
                c.id === selectedColor?.id ? { ...colorData, id: selectedColor.id } : c
              ));
            } else {
              // Lógica para agregar nuevo color
              const newColor = {
                ...colorData,
                id: Date.now().toString(),
                fecha_creacion: new Date().toISOString(),
                fecha_actualizacion: new Date().toISOString(),
                productos_count: 0
              };
              setColors(prev => [...prev, newColor]);
            }
            setShowForm(false);
            setSelectedColor(null);
            setIsEditing(false);
          }}
          onCancel={() => {
            setShowForm(false);
            setSelectedColor(null);
            setIsEditing(false);
          }}
          isEditing={isEditing}
        />
      )}

      {/* Loading Overlay */}
      <LoadingOverlay 
        isVisible={isLoading} 
        message="Procesando colores..." 
      />
    </div>
  );
};

export default ColorsPageModern;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPlus, 
  FaSearch, 
  FaFilter, 
  FaSort, 
  FaTh, 
  FaList, 
  FaBox,
  FaChartLine,
  FaEye,
  FaTimes
} from 'react-icons/fa';
import CategoryCard from '../components/CategoryCard';
import CategoryFormAdvanced from '../components/forms/CategoryFormAdvancedSimple';
import { ICategoryModel } from '../models/ICategoryModel';

const CategoriesPageModern: React.FC = () => {
  const [categories, setCategories] = useState<ICategoryModel[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<ICategoryModel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'activo' | 'inactivo'>('all');
  const [sortBy, setSortBy] = useState<'nombre' | 'fecha_creacion' | 'productos_count'>('nombre');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showForm, setShowForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ICategoryModel | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Mock data - En producción esto vendría de una API
  useEffect(() => {
    const mockCategories: ICategoryModel[] = [
      {
        id: '1',
        codigo_categoria: 'ROP001',
        nombre: 'Ropa Deportiva',
        descripcion: 'Ropa cómoda para hacer ejercicio y actividades deportivas',
        imagen: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
        estado: 'activo',
        fecha_creacion: '2024-01-15',
        productos_count: 45,
        color_categoria: '#8B5CF6',
        icono: 'fas fa-running',
        orden: 1
      },
      {
        id: '2',
        codigo_categoria: 'ACC001',
        nombre: 'Accesorios',
        descripcion: 'Complementos y accesorios de moda',
        imagen: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=400',
        estado: 'activo',
        fecha_creacion: '2024-01-10',
        productos_count: 32,
        color_categoria: '#EC4899',
        icono: 'fas fa-gem',
        orden: 2
      },
      {
        id: '3',
        codigo_categoria: 'CAL001',
        nombre: 'Calzado',
        descripcion: 'Zapatos, zapatillas y calzado en general',
        imagen: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        estado: 'activo',
        fecha_creacion: '2024-01-05',
        productos_count: 28,
        color_categoria: '#10B981',
        icono: 'fas fa-shoe-prints',
        orden: 3
      },
      {
        id: '4',
        codigo_categoria: 'VES001',
        nombre: 'Vestidos',
        descripcion: 'Vestidos elegantes para toda ocasión',
        estado: 'inactivo',
        fecha_creacion: '2024-01-01',
        productos_count: 15,
        color_categoria: '#F59E0B',
        icono: 'fas fa-tshirt',
        orden: 4
      }
    ];
    setCategories(mockCategories);
    setFilteredCategories(mockCategories);
  }, []);

  // Filtrar y ordenar categorías
  useEffect(() => {
    let filtered = categories.filter(category => {
      const matchesSearch = category.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (category.descripcion?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
      const matchesStatus = filterStatus === 'all' || category.estado === filterStatus;
      return matchesSearch && matchesStatus;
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
        default:
          return 0;
      }
    });

    setFilteredCategories(filtered);
  }, [categories, searchTerm, filterStatus, sortBy]);

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const handleEditCategory = (id: string) => {
    const category = categories.find(c => c.id === id);
    if (category) {
      setSelectedCategory(category);
      setIsEditing(true);
      setShowForm(true);
    }
  };

  const handleViewCategory = (id: string) => {
    const category = categories.find(c => c.id === id);
    if (category) {
      setSelectedCategory(category);
      setShowViewModal(true);
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleSubmitCategory = (categoryData: ICategoryModel) => {
    if (isEditing && selectedCategory) {
      setCategories(prev => prev.map(c => 
        c.id === selectedCategory.id ? { ...categoryData, id: selectedCategory.id } : c
      ));
    } else {
      const newCategory = {
        ...categoryData,
        id: Date.now().toString(),
        fecha_creacion: new Date().toISOString().split('T')[0],
        productos_count: 0
      };
      setCategories(prev => [...prev, newCategory]);
    }
    setShowForm(false);
  };

  const stats = {
    total: categories.length,
    active: categories.filter(c => c.estado === 'activo').length,
    inactive: categories.filter(c => c.estado === 'inactivo').length,
    totalProducts: categories.reduce((sum, c) => sum + (c.productos_count || 0), 0)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-fuchsia-50 dark:from-[#0f0c29] dark:via-[#24243e] dark:to-[#302b63] p-6">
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
                Gestión de Categorías
              </h1>
              <p className="text-gray-600 dark:text-purple-200 mt-2">
                Administra las categorías de productos de tu tienda
              </p>
            </div>
            
            <motion.button
              onClick={handleAddCategory}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-fuchsia-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus />
              Nueva Categoría
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Total Categorías</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                <FaBox className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Categorías Activas</p>
                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                <FaChartLine className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Categorías Inactivas</p>
                <p className="text-3xl font-bold text-red-600">{stats.inactive}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl">
                <FaBox className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Total Productos</p>
                <p className="text-3xl font-bold text-purple-600">{stats.totalProducts}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-xl">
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
          className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-purple-300" />
                <input
                  type="text"
                  placeholder="Buscar categorías..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
                />
              </div>

              {/* Filter by Status */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as 'all' | 'activo' | 'inactivo')}
                className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
              >
                <option value="all">Todos los estados</option>
                <option value="activo">Activos</option>
                <option value="inactivo">Inactivos</option>
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'nombre' | 'fecha_creacion' | 'productos_count')}
                className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm"
              >
                <option value="nombre">Ordenar por Nombre</option>
                <option value="fecha_creacion">Ordenar por Fecha</option>
                <option value="productos_count">Ordenar por Productos</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2 bg-gray-100 dark:bg-purple-900/30 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === 'grid' 
                    ? 'bg-fuchsia-500 text-white shadow-lg' 
                    : 'text-gray-600 dark:text-purple-200 hover:bg-white/50 dark:hover:bg-purple-800/50'
                }`}
              >
                <FaTh />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === 'list' 
                    ? 'bg-fuchsia-500 text-white shadow-lg' 
                    : 'text-gray-600 dark:text-purple-200 hover:bg-white/50 dark:hover:bg-purple-800/50'
                }`}
              >
                <FaList />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Categories Grid/List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12">
              <FaBox className="text-6xl text-gray-300 dark:text-purple-300/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-purple-200 mb-2">
                No se encontraron categorías
              </h3>
              <p className="text-gray-500 dark:text-purple-300">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Intenta ajustar los filtros de búsqueda' 
                  : 'Comienza creando tu primera categoría'
                }
              </p>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {filteredCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CategoryCard
                    category={category}
                    onView={handleViewCategory}
                    onEdit={handleEditCategory}
                    onDelete={handleDeleteCategory}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Category Form Modal */}
      <AnimatePresence>
        {showForm && (
          <CategoryFormAdvanced
            category={selectedCategory}
            onSubmit={handleSubmitCategory}
            onCancel={() => setShowForm(false)}
            isEditing={isEditing}
          />
        )}
      </AnimatePresence>

      {/* View Category Modal */}
      <AnimatePresence>
        {showViewModal && selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-gradient-to-br dark:from-[#1f1c2c] dark:to-[#928DAB] rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl"
                      style={{ backgroundColor: selectedCategory.color_categoria }}
                    >
                      {selectedCategory.imagen ? (
                        <img src={selectedCategory.imagen} alt="Category" className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <i className={selectedCategory.icono}></i>
                      )}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedCategory.nombre}</h2>
                      <p className="text-purple-100">{selectedCategory.codigo_categoria}</p>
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
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Descripción</h3>
                  <p className="text-gray-600 dark:text-purple-200">
                    {selectedCategory.descripcion || 'Sin descripción'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Estado</h4>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white mt-1 ${
                      selectedCategory.estado === 'activo' 
                        ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                        : 'bg-gradient-to-r from-red-400 to-rose-500'
                    }`}>
                      {selectedCategory.estado === 'activo' ? 'Activo' : 'Inactivo'}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Productos</h4>
                    <p className="text-2xl font-bold text-fuchsia-600">{selectedCategory.productos_count || 0}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Fecha de Creación</h4>
                    <p className="text-gray-600 dark:text-purple-200">
                      {selectedCategory.fecha_creacion ? new Date(selectedCategory.fecha_creacion).toLocaleDateString() : 'No disponible'}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Orden</h4>
                    <p className="text-gray-600 dark:text-purple-200">{selectedCategory.orden || 'No definido'}</p>
                  </div>
                </div>

                {selectedCategory.imagen && (
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Imagen</h4>
                    <img 
                      src={selectedCategory.imagen} 
                      alt={selectedCategory.nombre}
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoriesPageModern;

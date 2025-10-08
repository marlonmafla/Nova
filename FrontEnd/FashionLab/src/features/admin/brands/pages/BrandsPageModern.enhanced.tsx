import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaSearch, FaTh, FaList, FaTags, FaChartLine } from 'react-icons/fa';
import { brandsStore } from '@/features/admin/brands/context/BrandsStore';
import { IBrandModel } from '@/features/admin/brands/models/IBrandModel';
import BrandCard from '../components/BrandCard';
import AddBrandForm from '@/features/admin/brands/components/forms/AddBrandsForm';
import ModifyBrandForm from '@/features/admin/brands/components/forms/ModifyBrandsForm';
import DetailsBrandForm from '@/features/admin/brands/components/forms/DetailsBrandsForm';

const BrandsPageModernEnhanced: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [brands, setBrands] = useState<IBrandModel[]>([]);
  const [filteredBrands, setFilteredBrands] = useState<IBrandModel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'activo' | 'inactivo'>('all');
  const [sortBy, setSortBy] = useState<'nombre' | 'fecha_creacion' | 'productos_count'>('nombre');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Store integration
  const getBrands = brandsStore(state => state.getBrands);
  const addBrand = brandsStore(state => state.addBrand);
  const deleteBrand = brandsStore(state => state.deleteBrand);
  const modifyBrand = brandsStore(state => state.modifyBrand);
  const brandsList = brandsStore(state => state.brandsList);

  useEffect(() => {
    getBrands();
  }, [getBrands]);

  useEffect(() => {
    const mapped: IBrandModel[] = brandsList.map(b => ({
      id: String(b.codigo_marcas),
      codigo_marca: String(b.codigo_marcas),
      nombre: b.nombre,
      estado: 'activo',
      productos_count: 0,
      fecha_creacion: new Date().toISOString(),
    }));
    setBrands(mapped);
  }, [brandsList]);

  useEffect(() => {
    let list = [...brands];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter(b => (b.nombre || '').toLowerCase().includes(q) || (b.codigo_marca || '').toLowerCase().includes(q));
    }
    if (filterStatus !== 'all') list = list.filter(b => b.estado === filterStatus);
    list.sort((a, b) => {
      if (sortBy === 'nombre') return (a.nombre || '').localeCompare(b.nombre || '');
      if (sortBy === 'fecha_creacion') return new Date(b.fecha_creacion || '').getTime() - new Date(a.fecha_creacion || '').getTime();
      return (b.productos_count || 0) - (a.productos_count || 0);
    });
    setFilteredBrands(list);
  }, [brands, searchTerm, filterStatus, sortBy]);

  const stats = useMemo(() => ({
    total: brands.length,
    active: brands.filter(b => b.estado === 'activo').length,
    inactive: brands.filter(b => b.estado === 'inactivo').length,
    totalProducts: brands.reduce((sum, b) => sum + (b.productos_count || 0), 0)
  }), [brands]);

  const handleCreate = () => {
    setShowAddModal(true);
  };

  const handleEdit = (id: string) => {
    setSelectedId(Number(id));
    setShowModifyModal(true);
  };

  const handleView = (id: string) => {
    setSelectedId(Number(id));
    setShowDetailsModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Eliminar esta marca?')) {
      await deleteBrand(Number(id));
    }
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setShowModifyModal(false);
    setShowDetailsModal(false);
    setSelectedId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-fuchsia-50 dark:from-[#0f0c29] dark:via-[#24243e] dark:to-[#302b63] p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">Gestión de Marcas</h1>
              <p className="text-gray-600 dark:text-purple-200 mt-2">Administra las marcas de tus productos</p>
            </div>
            <motion.button
              onClick={handleCreate}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-fuchsia-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus />
              Nueva Marca
            </motion.button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Total Marcas</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                <FaTags className="text-white text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Marcas Activas</p>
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
                <p className="text-gray-600 dark:text-purple-200 text-sm">Marcas Inactivas</p>
                <p className="text-3xl font-bold text-red-600">{stats.inactive}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl">
                <FaTags className="text-white text-xl" />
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

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-purple-300" />
                <input type="text" placeholder="Buscar marcas..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm" />
              </div>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as 'all' | 'activo' | 'inactivo')} className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm">
                <option value="all">Todos los estados</option>
                <option value="activo">Activos</option>
                <option value="inactivo">Inactivos</option>
              </select>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'nombre' | 'fecha_creacion' | 'productos_count')} className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm">
                <option value="nombre">Ordenar por Nombre</option>
                <option value="fecha_creacion">Ordenar por Fecha</option>
                <option value="productos_count">Ordenar por Productos</option>
              </select>
            </div>
            <div className="flex gap-2 bg-gray-100 dark:bg-purple-900/30 rounded-xl p-1">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-fuchsia-500 text-white shadow-lg' : 'text-gray-600 dark:text-purple-200 hover:bg-white/50 dark:hover:bg-purple-800/50'}`}><FaTh /></button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-fuchsia-500 text-white shadow-lg' : 'text-gray-600 dark:text-purple-200 hover:bg-white/50 dark:hover:bg-purple-800/50'}`}><FaList /></button>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          {filteredBrands.length === 0 ? (
            <div className="text-center py-12">
              <FaTags className="text-6xl text-gray-300 dark:text-purple-300/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-purple-200 mb-2">No se encontraron marcas</h3>
              <p className="text-gray-500 dark:text-purple-300">{searchTerm || filterStatus !== 'all' ? 'Prueba ajustando los filtros' : 'Comienza creando tu primera marca'}</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
              {filteredBrands.map((b, index) => (
                <motion.div key={b.id || b.codigo_marca} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
                  <BrandCard brand={b} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-3xl">
              <AddBrandForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
            </div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showModifyModal && selectedId !== null && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-3xl">
              <ModifyBrandForm codigo_marcas={selectedId} showModifyModal={showModifyModal} actionOnClose={handleCloseModal} />
            </div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDetailsModal && selectedId !== null && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-3xl">
              <DetailsBrandForm codigo_marcas={selectedId} showDetailsModal={showDetailsModal} actionOnClose={handleCloseModal} />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BrandsPageModernEnhanced;
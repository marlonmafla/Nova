import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaSearch, FaTh, FaList, FaPalette, FaChartLine } from 'react-icons/fa';
import ColorFormSimple from '../../colors/components/forms/ColorFormSimple';
import ColorCard from '../components/ColorCard';
import { IColorModel } from '../../colors/models/IColorModel';
import { colorsStore } from '@/features/admin/colors/context/colorsStore';

const ColorsPageModernEnhanced: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [colors, setColors] = useState<IColorModel[]>([]);
  const [filteredColors, setFilteredColors] = useState<IColorModel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'activo' | 'inactivo'>('all');
  const [sortBy, setSortBy] = useState<'nombre' | 'fecha_creacion' | 'productos_count'>('nombre');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedColor, setSelectedColor] = useState<IColorModel | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Store integration
  const getColors = colorsStore(state => state.getColors);
  const addColor = colorsStore(state => state.addColor);
  const deleteColor = colorsStore(state => state.deleteColor);
  const modifyColor = colorsStore(state => state.modifyColor);
  const colorsList = colorsStore(state => state.colorsList);

  useEffect(() => {
    // Fetch from backend
    getColors();
  }, [getColors]);

  useEffect(() => {
    // Map store DTOs to UI model used by this page
    const mapped: IColorModel[] = colorsList.map(c => ({
      id: c.id,
      codigo_color: c.codigo_color,
      nombre: c.nombre,
      valor_hex: c.codigo_color,
      valor_rgb: '',
      estado: 'activo',
      productos_count: 0,
      fecha_creacion: new Date().toISOString(),
    }));
    setColors(mapped);
  }, [colorsList]);

  useEffect(() => {
    let list = [...colors];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter(c => (c.nombre || '').toLowerCase().includes(q) || (c.codigo_color || '').toLowerCase().includes(q));
    }
    if (filterStatus !== 'all') list = list.filter(c => c.estado === filterStatus);
    list.sort((a, b) => {
      if (sortBy === 'nombre') return (a.nombre || '').localeCompare(b.nombre || '');
      if (sortBy === 'fecha_creacion') return new Date(b.fecha_creacion || '').getTime() - new Date(a.fecha_creacion || '').getTime();
      return (b.productos_count || 0) - (a.productos_count || 0);
    });
    setFilteredColors(list);
  }, [colors, searchTerm, filterStatus, sortBy]);

  const stats = useMemo(() => ({
    total: colors.length,
    active: colors.filter(c => c.estado === 'activo').length,
    inactive: colors.filter(c => c.estado === 'inactivo').length,
    totalProducts: colors.reduce((sum, c) => sum + (c.productos_count || 0), 0)
  }), [colors]);

  const handleCreate = async (color: IColorModel) => {
    await addColor({ codigo_color: color.valor_hex || color.codigo_color, nombre: color.nombre });
    setShowModal(false);
  };

  const handleEdit = (id: string) => {
    const found = colors.find(c => c.id === id);
    if (found) {
      setSelectedColor(found);
      setIsEditing(true);
      setShowModal(true);
    }
  };

  const handleUpdate = async (updated: IColorModel) => {
    if (updated.id) {
      await modifyColor(updated.id, { codigo_color: updated.valor_hex || updated.codigo_color, nombre: updated.nombre });
    }
    setShowModal(false);
    setIsEditing(false);
    setSelectedColor(null);
  };

  const handleView = (id: string) => {
    const found = colors.find(c => c.id === id);
    if (found) alert(`Color: ${found.nombre} (${found.valor_hex})`);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Eliminar este color?')) {
      await deleteColor(id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-fuchsia-50 dark:from-[#0f0c29] dark:via-[#24243e] dark:to-[#302b63] p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">Gestión de Colores</h1>
              <p className="text-gray-600 dark:text-purple-200 mt-2">Administra los colores de tus productos</p>
            </div>
            <motion.button onClick={() => { setSelectedColor(null); setIsEditing(false); setShowModal(true); }} className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-fuchsia-500/25" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <FaPlus />
              Nuevo Color
            </motion.button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Total Colores</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                <FaPalette className="text-white text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Colores Activos</p>
                <p className="text-3xl font-bold text-green-600">{colors.filter(c => c.estado === 'activo').length}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                <FaChartLine className="text-white text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-purple-200 text-sm">Colores Inactivos</p>
                <p className="text-3xl font-bold text-red-600">{colors.filter(c => c.estado === 'inactivo').length}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl">
                <FaPalette className="text-white text-xl" />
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
                <input type="text" placeholder="Buscar colores..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-purple-300/30 focus:border-fuchsia-500 focus:outline-none transition-all duration-300 bg-white/50 dark:bg-purple-900/30 backdrop-blur-sm" />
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
          {filteredColors.length === 0 ? (
            <div className="text-center py-12">
              <FaPalette className="text-6xl text-gray-300 dark:text-purple-300/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-purple-200 mb-2">No se encontraron colores</h3>
              <p className="text-gray-500 dark:text-purple-300">{searchTerm || filterStatus !== 'all' ? 'Prueba ajustando los filtros' : 'Comienza creando tu primer color'}</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
              {filteredColors.map((c, index) => (
                <motion.div key={c.id || c.codigo_color} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
                  <ColorCard color={c} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-3xl">
              {isEditing && selectedColor ? (
                <ColorFormSimple color={selectedColor} isEditing onSubmit={handleUpdate} onCancel={() => { setShowModal(false); setIsEditing(false); setSelectedColor(null); }} />
              ) : (
                <ColorFormSimple onSubmit={handleCreate} onCancel={() => setShowModal(false)} />
              )}
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ColorsPageModernEnhanced;
import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaRuler, FaSearch, FaTrash, FaPlus } from 'react-icons/fa';
import ModifySizeForm from '@/features/admin/sizes/components/forms/ModifySizesForm';

type Estado = 'activo' | 'inactivo';

interface Size {
  id: string;
  nombre: string;
  abreviacion?: string;
  codigo_talla?: string;
  estado: Estado;
  tipo_talla: 'ropa' | 'calzado' | 'accesorios' | 'universal';
  sistema_medida?: string;
  descripcion?: string;
  es_popular?: boolean;
}

const STORAGE_KEY = 'sizes:list:v1';

function loadSizes(): Size[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveSizes(sizes: Size[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sizes));
}

export default function SizesPageModern() {
  const [sizes, setSizes] = useState<Size[]>(() => loadSizes());
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | Estado>('all');
  const [showModifyModal, setShowModifyModal] = useState(false);

  useEffect(() => {
    saveSizes(sizes);
  }, [sizes]);

  const stats = useMemo(() => {
    const total = sizes.length;
    const active = sizes.filter(s => s.estado === 'activo').length;
    const popular = sizes.filter(s => s.es_popular).length;
    const byType = {
      ropa: sizes.filter(s => s.tipo_talla === 'ropa').length,
      calzado: sizes.filter(s => s.tipo_talla === 'calzado').length,
      accesorios: sizes.filter(s => s.tipo_talla === 'accesorios').length,
      universal: sizes.filter(s => s.tipo_talla === 'universal').length,
    };
    return { total, active, popular, byType };
  }, [sizes]);

  const filtered = useMemo(() => {
    return sizes.filter(s => {
      const matchesSearch = [s.nombre, s.abreviacion, s.codigo_talla]
        .filter(Boolean)
        .some(v => String(v).toLowerCase().includes(search.toLowerCase()));
      const matchesStatus = filterStatus === 'all' || s.estado === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [sizes, search, filterStatus]);

  const handleDelete = (id: string) => {
    const ok = window.confirm('¿Eliminar esta talla?');
    if (!ok) return;
    setSizes(prev => prev.filter(s => s.id !== id));
  };

  const handleCreate = () => {
    setShowModifyModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Gestión de Tallas
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">
                Administra las tallas y medidas de tu tienda
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCreate}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md"
            >
              <FaPlus />
              Crear talla
            </motion.button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Total Tallas</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                <FaRuler className="text-white text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow-lg">
            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Tallas Activas</p>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{stats.active}</p>
          </div>
          <div className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow-lg">
            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Populares</p>
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{stats.popular}</p>
          </div>
          <div className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow-lg">
            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Ropa</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.byType.ropa}</p>
          </div>
          <div className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow-lg">
            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Calzado</p>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{stats.byType.calzado}</p>
          </div>
          <div className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow-lg">
            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Accesorios</p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.byType.accesorios}</p>
          </div>
        </motion.div>

        {/* Filtros */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
          <div className="relative min-w-[280px] flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar tallas..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-slate-200 focus:border-blue-500 bg-white/70 dark:bg-slate-700/70"
            />
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as 'all' | Estado)}
              className="px-4 py-3.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 bg-white/70 dark:bg-slate-700/70"
            >
              <option value="all">Todos los estados</option>
              <option value="activo">Activos</option>
              <option value="inactivo">Inactivos</option>
            </select>
          </div>
        </div>

        {/* Lista */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white/70 dark:bg-slate-800/70 rounded-2xl">
            <div className="mx-auto w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
              <FaRuler className="text-blue-600" />
            </div>
            <p className="text-slate-700 dark:text-slate-300 mb-3">No hay tallas que coincidan con el filtro.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(s => (
              <div key={s.id} className="bg-white/70 dark:bg-slate-800/70 rounded-2xl p-6 shadow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold">{s.nombre}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${s.estado === 'activo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{s.estado}</span>
                    <button
                      onClick={() => handleDelete(s.id)}
                      className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs inline-flex items-center gap-1"
                      title="Eliminar talla"
                    >
                      <FaTrash />
                      Eliminar
                    </button>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{s.descripcion || 'Sin descripción'}</p>
              </div>
            ))}
          </div>
        )}

        {showModifyModal && (
          <ModifySizeForm
            codigo_tallas={0}
            showModifyModal={showModifyModal}
            actionOnClose={() => setShowModifyModal(false)}
            mode="create"
          />
        )}
      </div>
    </div>
  );
}
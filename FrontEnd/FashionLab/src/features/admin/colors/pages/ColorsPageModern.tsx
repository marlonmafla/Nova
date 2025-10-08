import React, { useState } from 'react';
import ColorFormSimple from '../../colors/components/forms/ColorFormSimple';
import { IColorModel } from '../../colors/models/IColorModel';

const ColorsPageModern: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [colors, setColors] = useState<IColorModel[]>([]);

  const handleCreate = (color: IColorModel) => {
    setColors((prev) => [{
      id: color.id || Math.floor(Math.random() * 1000000),
      fecha_creacion: new Date().toISOString(),
      fecha_actualizacion: new Date().toISOString(),
      productos_count: 0,
      ...color,
    }, ...prev]);
    setShowModal(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Gestión de Colores</h1>
          <p className="text-gray-600 dark:text-pink-200">Administra los colores de tus productos</p>
        </div>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md">
          Nuevo Color
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="w-full max-w-3xl">
            <ColorFormSimple onSubmit={handleCreate} onCancel={() => setShowModal(false)} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {colors.map((c) => (
          <div key={c.codigo_color} className="p-4 rounded-xl border border-gray-200 dark:border-pink-300/30 bg-white dark:bg-pink-950">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full" style={{ backgroundColor: c.valor_hex }} />
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">{c.nombre}</p>
                <p className="text-sm text-gray-600 dark:text-pink-200">{c.codigo_color} • {c.valor_hex}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorsPageModern;
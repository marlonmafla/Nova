// React
import { useState } from 'react';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';
// React-Router
import { Outlet } from 'react-router-dom';
// Shared
import SideBar from '@/shared/components/navs/SideBar';

const AdminLayout = () => {
  const [showIconsMenu, setShowIconsMenu] = useState<boolean>(false);

  return (
    // Contenedor de la app administrativa con gradiente de fondo
    <div
      className={`grid ${!showIconsMenu ? 'grid-cols-[260px_1fr]' : 'grid-cols-[90px_1fr]'} min-h-dvh min-w-dvh ease-in-out duration-250 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100`}
    >
      {/* Sidebar de la app */}
      <div className="bg-white/80 backdrop-blur-xl border-r border-slate-200/50 shadow-xl">
        <SideBar showIconsMenu={showIconsMenu} setShowIconsMenu={setShowIconsMenu} />
      </div>

      {/* Contenido de la app */}
      <main className={`flex flex-col min-h-screen`}>
        {/* Cabecera de la app */}
        <section className="bg-white/70 backdrop-blur-xl min-h-[70px] py-3 px-6 border-b border-slate-200/50 shadow-sm">
          <div className="flex flex-row justify-end items-center gap-6 h-full">
            <div className="cursor-pointer relative hover:scale-110 transition-transform duration-200">
              <Icon icon="tabler:bell" width="28" height="28" className="text-slate-600" />
              <span className="absolute -top-1 -right-1 inline-block w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse" />
            </div>
            <div className="cursor-pointer flex flex-row items-center gap-3 hover:bg-slate-100/50 rounded-lg px-3 py-2 transition-all duration-200">
              <Icon icon="tabler:user-circle" width="40" height="40" className="text-blue-600" />
              <span className="text-slate-700 font-semibold">Simon</span>
            </div>
          </div>
        </section>

        {/* Contenido dinamico de la app */}
        <section className="min-h-100 px-8 py-6 flex-grow">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 h-full">
            <Outlet />
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminLayout;

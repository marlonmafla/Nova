// React
import React, { useEffect, useState } from 'react';
// Motion
import { motion } from 'framer-motion';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';
// React-Router
import { NavLink, useLocation } from 'react-router-dom';
// Shared
import { sideBarList } from '@/shared/utils/staticData';
import { ISideBar } from '@/shared/interfaces/navs/ISideBar';

const SideBar: React.FC<ISideBar> = ({ showIconsMenu, setShowIconsMenu }) => {
  // Variables para verificar que submenu esta abierto
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // Variables para localizar en que pagina estamos
  const location = useLocation();

  // Efecto inicial para abrir el sidebar a la pagina actual
  useEffect(() => {
    sideBarList.forEach(({ title, items }) => {
      if (items.some(item => location.pathname.startsWith(item.to))) setOpenMenu(title);
    });
  }, [location.pathname]);

  // Metodo para arbir el menu
  const handleToggleMenu = (title: string) => setOpenMenu(openMenu === title ? title : title);

  // Metodo para encontrar que ruta esta activa
  const handleIsActiveRoute = (to: string) => location.pathname.endsWith(to);
  return (
    <aside className="h-full">
      {/* SideBar para el modulo administrativo */}
      <section className="flex flex-col min-h-screen">
      {/* Seccion con el logo y nombre de la empresa */}
       <motion.div
         className="flex items-center justify-center py-6 border-b border-slate-200/50 gap-3 cursor-pointer hover:bg-slate-50/50 transition-colors duration-200"
         onClick={() => setShowIconsMenu(!showIconsMenu)}
         whileHover={{ scale: 1.02 }}
         whileTap={{ scale: 0.98 }}
       >
         <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-2 rounded-xl shadow-lg">
           <Icon icon="tabler:shirt" width="28" height="28" />
         </div>
         {!showIconsMenu && (
           <motion.span
             className="text-slate-800 font-bold text-xl"
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
           >
             Nova
           </motion.span>
         )}
       </motion.div>

      {/* Seccion con las opciones de navegacion */}
      <article
        className={`flex-grow ${showIconsMenu ? 'overflow-y-auto' : ''} max-h-[calc(100vh-100px)] py-4`}
      >
        {/* Lista de elementos de navegacion */}
        {sideBarList.map(({ title, items }) => (
          <React.Fragment key={title}>
            {!showIconsMenu ? (
              <motion.div
                onClick={() => handleToggleMenu(title)}
                className={`flex cursor-pointer items-center justify-between text-slate-600 font-medium py-3 px-4 mx-2 rounded-lg hover:bg-slate-100/70 transition-all duration-200 ${openMenu === title ? 'font-bold bg-blue-50 text-blue-700 border-l-4 border-blue-500' : ''}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: openMenu === title ? 1 : 0.8 }}
                whileHover={{ scale: 1.02 }}
              >
                <span>{title}</span>
                <Icon
                  icon={`tabler:chevron-${openMenu === title ? 'down' : 'right'}`}
                  width="20" 
                  height="20"
                  className={`${openMenu == title ? 'text-blue-600' : 'text-slate-500'}`}
                />
              </motion.div>
            ) : (
              ''
            )}

            {/* Validacion para saber si mostrar los iconos o los iconos y el texto */}
            {!showIconsMenu ? (
              // Opcion de mostrar iconos con texto
              <React.Fragment>
                {openMenu === title && ( // Validacion para abrir el menu al que demos clic
                  <motion.div
                    className="overflow-y-auto max-h-[calc(100vh-360px)] mb-2"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: openMenu === title ? 1 : 0,
                      height: openMenu === title ? 'auto' : 0,
                    }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: 'spring', duration: 0.2, stiffness: 120, damping: 20 }}
                  >
                    {/* Lista con los elementos de cada ruta */}
                    {items.map(({ name, icon, to }) => (
                      <NavLink
                        key={name}
                        to={to}
                        className={`flex items-center gap-3 py-3 px-4 mx-4 text-slate-600 hover:bg-slate-100/70 rounded-lg transition-all duration-200 group
                        ${handleIsActiveRoute(to) ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-lg' : ''}
                    `}
                      >
                        <Icon 
                          icon={icon} 
                          width="20" 
                          height="20" 
                          className={`${handleIsActiveRoute(to) ? 'text-white' : 'text-blue-500 group-hover:text-blue-600'}`} 
                        />
                        <span className={`${handleIsActiveRoute(to) ? 'text-white' : 'text-slate-700'}`}>{name}</span>
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </React.Fragment>
            ) : (
              // Opcion de mostrar iconos sin texto
              <motion.div
                className="max-h-screen mb-2"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: 1,
                  height: 'auto',
                }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: 'spring', duration: 0.2, stiffness: 120, damping: 20 }}
              >
                {items.map(({ name, icon, to }) => (
                  <NavLink
                    key={name}
                    to={to}
                    className={`flex items-center justify-center gap-3 py-3 px-3 mx-3 text-slate-600 hover:bg-slate-100/70 rounded-lg transition-all duration-200
                          ${handleIsActiveRoute(to) ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg' : ''}
                          `}
                  >
                    <Icon 
                      icon={icon} 
                      width="22" 
                      height="22" 
                      className={`${handleIsActiveRoute(to) ? 'text-white' : 'text-blue-500'}`} 
                    />
                  </NavLink>
                ))}
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </article>
    </section>
    </aside>
  );
};

export default SideBar;

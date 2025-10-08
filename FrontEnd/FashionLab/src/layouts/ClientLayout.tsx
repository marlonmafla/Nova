import { Outlet } from 'react-router-dom';

const ClientLayout = () => {
  return (
    // Contenedor de la app publica
    <div>
      <Outlet />
    </div>
  );
};

export default ClientLayout;

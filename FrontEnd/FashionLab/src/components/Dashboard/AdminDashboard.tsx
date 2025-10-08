import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaBox, FaUsers, FaChartBar, FaCog, FaShoppingCart, 
  FaTags, FaWarehouse, FaFileInvoiceDollar, FaUserShield,
  FaBell, FaSearch, FaPlus, FaEye, FaEdit, FaTrash
} from 'react-icons/fa';
import ProductsCRUD from '../Products/ProductsCRUD';
import { productsService, Product } from '../../services/api/productsService';

interface AdminDashboardProps {
  user?: {
    name: string;
    email: string;
    role: string;
  };
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [showProductsCRUD, setShowProductsCRUD] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsData = await productsService.getAllProducts();
      setProducts(productsData);
      setTotalProducts(productsData.length);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Resumen', icon: FaChartBar },
    { id: 'products', label: 'Productos', icon: FaBox },
    { id: 'users', label: 'Usuarios', icon: FaUsers },
    { id: 'orders', label: 'Pedidos', icon: FaShoppingCart },
    { id: 'categories', label: 'Categorías', icon: FaTags },
    { id: 'inventory', label: 'Inventario', icon: FaWarehouse },
    { id: 'reports', label: 'Reportes', icon: FaFileInvoiceDollar },
    { id: 'settings', label: 'Configuración', icon: FaCog },
  ];

  const stats = [
    { label: 'Total Productos', value: loading ? '...' : totalProducts.toString(), change: '+12%', color: 'blue' },
    { label: 'Usuarios Activos', value: '856', change: '+8%', color: 'green' },
    { label: 'Pedidos Hoy', value: '42', change: '+15%', color: 'purple' },
    { label: 'Ingresos Mes', value: '$12,450', change: '+22%', color: 'orange' },
  ];

  const recentProducts = products.slice(0, 4).map(product => ({
    id: product.codigo_producto,
    name: product.nombre,
    // Asegura que precio_unitario sea numérico para usar toFixed
    price: `$${Number(product.precio_unitario ?? 0).toFixed(2)}`,
    stock: Math.floor(Math.random() * 100), // Simulado hasta tener inventario real
    status: product.estado ? 'Activo' : 'Inactivo'
  }));

  const handleProductsClick = () => {
    setShowProductsCRUD(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Nova Admin</h1>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <FaBell className="text-xl" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <FaUserShield className="text-white text-sm" />
              </div>
              <div className="text-sm">
                <div className="font-medium text-gray-900">{user?.name || 'Admin'}</div>
                <div className="text-gray-500">{user?.role || 'Administrador'}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveSection(item.id);
                      if (item.id === 'products') {
                        handleProductsClick();
                      }
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeSection === item.id
                        ? 'bg-blue-100 text-blue-700 border-r-4 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="text-lg" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      </div>
                      <div className={`text-sm font-medium ${
                        stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    onClick={handleProductsClick}
                    className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <FaPlus className="text-blue-600" />
                    <span className="font-medium">Nuevo Producto</span>
                  </button>
                  
                  <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <FaUsers className="text-green-600" />
                    <span className="font-medium">Gestionar Usuarios</span>
                  </button>
                  
                  <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <FaChartBar className="text-purple-600" />
                    <span className="font-medium">Ver Reportes</span>
                  </button>
                </div>
              </div>

              {/* Recent Products */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Productos Recientes</h2>
                    <button
                      onClick={handleProductsClick}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Ver todos
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Producto
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Precio
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Stock
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Estado
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{product.price}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{product.stock}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              product.status === 'Activo' ? 'bg-green-100 text-green-800' :
                              product.status === 'Bajo Stock' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {product.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-900">
                                <FaEye />
                              </button>
                              <button className="text-green-600 hover:text-green-900">
                                <FaEdit />
                              </button>
                              <button className="text-red-600 hover:text-red-900">
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Otras secciones del dashboard */}
          {activeSection !== 'overview' && activeSection !== 'products' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {menuItems.find(item => item.id === activeSection)?.label}
              </h2>
              <p className="text-gray-600">
                Esta sección está en desarrollo. Pronto tendrás acceso completo a todas las funcionalidades.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Products CRUD Modal */}
      <ProductsCRUD 
        isOpen={showProductsCRUD}
        onClose={() => setShowProductsCRUD(false)}
      />
    </div>
  );
};

export default AdminDashboard;
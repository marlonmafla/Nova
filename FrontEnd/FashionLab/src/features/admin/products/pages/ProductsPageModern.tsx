import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { IProductsModel } from '../models/IProductsModel';
import ProductCard from '../components/ProductCard';
import ProductFormAdvanced from '../components/forms/ProductFormAdvanced';
import LoadingOverlay from '../../../../shared/components/ui/LoadingOverlay';

const ProductsPageModern: React.FC = () => {
  const [products, setProducts] = useState<IProductsModel[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<IProductsModel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'stock' | 'created'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [selectedProduct, setSelectedProduct] = useState<IProductsModel | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Quitar productos de ejemplo: comenzar con lista vacía
  useEffect(() => {
    setFilteredProducts(products);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.codigo_productos.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.referencia.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 0 || product.codigo_categoria === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || product.estado === selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });

    // Sort products
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'name':
          aValue = a.nombre.toLowerCase();
          bValue = b.nombre.toLowerCase();
          break;
        case 'price':
          aValue = a.precio_unitario;
          bValue = b.precio_unitario;
          break;
        case 'stock':
          aValue = a.stock;
          bValue = b.stock;
          break;
        case 'created':
          aValue = a.fecha_creacion?.getTime() || 0;
          bValue = b.fecha_creacion?.getTime() || 0;
          break;
        default:
          aValue = a.nombre.toLowerCase();
          bValue = b.nombre.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, selectedStatus, sortBy, sortOrder]);

  const handleCreateProduct = () => {
    setFormMode('create');
    setSelectedProduct(null);
    setIsFormOpen(true);
  };

  const handleEditProduct = async (product: IProductsModel) => {
    setIsLoading(true);
    // Simular carga
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setFormMode('edit');
    setSelectedProduct(product);
    setIsFormOpen(true);
    setIsLoading(false);
  };

  const handleViewProduct = async (product: IProductsModel) => {
    setIsLoading(true);
    // Simular carga
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setSelectedProduct(product);
    setIsViewModalOpen(true);
    setIsLoading(false);
  };

  const handleDeleteProduct = async (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      setIsLoading(true);
      // Simular carga
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProducts(prev => prev.filter(p => p.id !== id));
      setIsLoading(false);
    }
  };

  const handleSubmitProduct = (productData: IProductsModel) => {
    if (formMode === 'create') {
      const newProduct = {
        ...productData,
        id: Math.max(...products.map(p => p.id || 0)) + 1,
        fecha_creacion: new Date(),
        fecha_actualizacion: new Date()
      };
      setProducts(prev => [...prev, newProduct]);
    } else {
      setProducts(prev => prev.map(p => 
        p.id === selectedProduct?.id 
          ? { ...productData, id: p.id, fecha_actualizacion: new Date() }
          : p
      ));
    }
  };

  const getStatsCards = () => {
    const totalProducts = products.length;
    const activeProducts = products.filter(p => p.estado === 'activo').length;
    const lowStockProducts = products.filter(p => p.stock <= (p.stock_minimo || 5) && p.stock > 0).length;
    const outOfStockProducts = products.filter(p => p.stock === 0).length;

    return [
      {
        title: 'Total Productos',
        value: totalProducts,
        icon: 'tabler:package',
        color: 'text-blue-400',
        bgColor: 'bg-blue-500/10'
      },
      {
        title: 'Productos Activos',
        value: activeProducts,
        icon: 'tabler:check-circle',
        color: 'text-green-400',
        bgColor: 'bg-green-500/10'
      },
      {
        title: 'Stock Bajo',
        value: lowStockProducts,
        icon: 'tabler:alert-triangle',
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/10'
      },
      {
        title: 'Sin Stock',
        value: outOfStockProducts,
        icon: 'tabler:x-circle',
        color: 'text-red-400',
        bgColor: 'bg-red-500/10'
      }
    ];
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-100)]">Gestión de Productos</h1>
          <p className="text-[var(--color-200)] mt-1">Administra tu inventario de productos</p>
        </div>
        <button
          onClick={handleCreateProduct}
          className="bg-gradient-to-r from-indigo-500 to-fuchsia-600 text-white px-6 py-3 rounded-lg shadow-md hover:from-indigo-600 hover:to-fuchsia-700 transition-all flex items-center space-x-2 z-20 relative"
        >
          <Icon icon="tabler:plus" width="20" height="20" />
          <span>Nuevo Producto</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {getStatsCards().map((stat, index) => (
          <div key={index} className="bg-[var(--negro-500)] border border-[var(--negro-300)] rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[var(--color-200)] text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-[var(--color-100)] mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <Icon icon={stat.icon} width="24" height="24" className={stat.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-[var(--negro-500)] border border-[var(--negro-300)] rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="block text-[var(--color-100)] font-medium mb-2">Buscar</label>
            <div className="relative">
              <Icon icon="tabler:search" width="20" height="20" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--color-200)]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre, código o referencia..."
                className="w-full pl-10 pr-4 py-3 bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)]"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-[var(--color-100)] font-medium mb-2">Categoría</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(parseInt(e.target.value))}
              className="w-full px-4 py-3 bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)]"
            >
              <option value={0}>Todas</option>
              <option value={1}>Camisetas</option>
              <option value={2}>Pantalones</option>
              <option value={3}>Zapatos</option>
              <option value={4}>Accesorios</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[var(--color-100)] font-medium mb-2">Estado</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)]"
            >
              <option value="all">Todos</option>
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
              <option value="agotado">Agotado</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-[var(--color-100)] font-medium mb-2">Ordenar por</label>
            <div className="flex space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="flex-1 px-3 py-3 bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)]"
              >
                <option value="name">Nombre</option>
                <option value="price">Precio</option>
                <option value="stock">Stock</option>
                <option value="created">Fecha</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-3 bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg text-[var(--color-100)] hover:bg-[var(--negro-400)] transition-colors"
              >
                <Icon icon={sortOrder === 'asc' ? 'tabler:sort-ascending' : 'tabler:sort-descending'} width="20" height="20" />
              </button>
            </div>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-[var(--negro-300)]">
          <p className="text-[var(--color-200)]">
            Mostrando {filteredProducts.length} de {products.length} productos
          </p>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-[var(--color-300)] text-white' 
                  : 'bg-[var(--negro-450)] text-[var(--color-200)] hover:bg-[var(--negro-400)]'
              }`}
            >
              <Icon icon="tabler:grid-dots" width="20" height="20" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' 
                  ? 'bg-[var(--color-300)] text-white' 
                  : 'bg-[var(--negro-450)] text-[var(--color-200)] hover:bg-[var(--negro-400)]'
              }`}
            >
              <Icon icon="tabler:list" width="20" height="20" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid/List */}
      {filteredProducts.length === 0 ? (
        <div className="bg-[var(--negro-500)] border border-[var(--negro-300)] rounded-xl p-12 text-center">
          <Icon icon="tabler:package-off" width="64" height="64" className="mx-auto text-[var(--negro-300)] mb-4" />
          <h3 className="text-xl font-semibold text-[var(--color-100)] mb-2">No se encontraron productos</h3>
          <p className="text-[var(--color-200)] mb-6">
            {searchTerm || selectedCategory !== 0 || selectedStatus !== 'all' 
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'Comienza agregando tu primer producto'
            }
          </p>
          {!searchTerm && selectedCategory === 0 && selectedStatus === 'all' && (
            <button
              onClick={handleCreateProduct}
              className="bg-[var(--color-300)] text-white px-6 py-3 rounded-lg hover:bg-[var(--color-400)] transition-colors"
            >
              Crear Primer Producto
            </button>
          )}
        </div>
      ) : (
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
              onView={handleViewProduct}
            />
          ))}
        </div>
      )}

      {/* Product Form Modal */}
      <ProductFormAdvanced
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitProduct}
        product={selectedProduct}
        mode={formMode}
      />

      {/* View Product Modal */}
      {isViewModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Detalles del Producto</h2>
                <button
                  onClick={() => setIsViewModalOpen(false)}
                  className="text-white hover:text-red-300 transition-colors"
                >
                  <Icon icon="tabler:x" width="24" height="24" />
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  {selectedProduct.imagen_url && (
                    <img
                      src={selectedProduct.imagen_url}
                      alt={selectedProduct.nombre}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-xl font-bold text-[var(--color-100)] mb-2">
                    {selectedProduct.nombre}
                  </h3>
                  <p className="text-[var(--color-200)] mb-4">
                    {selectedProduct.descripcion}
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[var(--color-200)] text-sm">Código</label>
                      <p className="text-[var(--color-100)] font-medium">{selectedProduct.codigo_productos}</p>
                    </div>
                    <div>
                      <label className="text-[var(--color-200)] text-sm">Referencia</label>
                      <p className="text-[var(--color-100)] font-medium">{selectedProduct.referencia}</p>
                    </div>
                    <div>
                      <label className="text-[var(--color-200)] text-sm">Precio</label>
                      <p className="text-[var(--color-100)] font-medium">
                        ${selectedProduct.precio_unitario.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <label className="text-[var(--color-200)] text-sm">Stock</label>
                      <p className="text-[var(--color-100)] font-medium">{selectedProduct.stock}</p>
                    </div>
                    <div>
                      <label className="text-[var(--color-200)] text-sm">Estado</label>
                      <p className="text-[var(--color-100)] font-medium capitalize">{selectedProduct.estado}</p>
                    </div>
                    <div>
                      <label className="text-[var(--color-200)] text-sm">Destacado</label>
                      <p className="text-[var(--color-100)] font-medium">
                        {selectedProduct.destacado ? 'Sí' : 'No'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating action button para agregar producto */}
      <button
        onClick={handleCreateProduct}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-indigo-500 to-fuchsia-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:from-indigo-600 hover:to-fuchsia-700 transition-all z-30"
        aria-label="Agregar producto"
      >
        <Icon icon="tabler:plus" width="24" height="24" />
      </button>

      {/* Loading Overlay */}
      <LoadingOverlay 
        isVisible={isLoading} 
        message="Procesando productos..." 
      />
    </div>
  );
};

export default ProductsPageModern;

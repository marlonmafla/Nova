// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Categories
import { useEmptyTheCategoryRef } from '@/features/admin/category/hooks/useEmptyTheCategoryRef';
import CategoryTable from '@/features/admin/category/components/tables/CategoryTable';
import AddCategoryForm from '@/features/admin/category/components/forms/AddCategoryForm';
import DetailsCategoryForm from '@/features/admin/category/components/forms/DetailsCategoryForm';
import ModifyCategoryForm from '@/features/admin/category/components/forms/ModifyCategoryForm';
import { categoryStore } from '@/features/admin/category/context/categoryStore';
import CategoryCard from '@/features/admin/category/components/CategoryCard';
// Shared
import TitleSection from '@/shared/components/bases/TitleSection';
import SearchSection from '@/shared/components/bases/SearchSection';
import AddSection from '@/shared/components/bases/AddSection';
import DinamicContentSection from '@/shared/components/bases/DinamicContentSection';
import TableSection from '@/shared/components/bases/TableSection';
import PaginationSection from '@/shared/components/bases/PaginationSection';
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
import { FaPlus, FaBox, FaChartLine, FaTh, FaList } from 'react-icons/fa';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
import LoadingSpinner from '@/shared/components/loading/LoadingSpinner';
import { paginationStore } from '@/shared/context/paginationStore';

const CategoryPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el Id de la categoria
  const [categoryId, setCategoryId] = useState<number | null>(null);

  // Estado para manejar el ordenamiento de la tabla
  const [orderTable, setOrderTable] = useState('');
  // Estado para manejar la busqueda de la tabla
  const [searchInput, setSearchInput] = useState<string | null>(null);

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // ========== HOOKS ========== //
  // Referencia para la busqueda de la tabla
  const emptyTheCategoryRef = useEmptyTheCategoryRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const categoriesCounter = categoryStore(state => state.categoriesCounter);
  const categoriesList = categoryStore(state => state.categoriesList);
  const isLoadingCategory = categoryStore(state => state.isLoadingCategory);
  // const errorMessageCategories = categoryStore(state => state.errorMessageCategory);

  // Metodos
  const getCategoriesCounter = categoryStore(state => state.getCategoriesCounter);
  const getCategories = categoryStore(state => state.getCategories);
  const deleteCategory = categoryStore(state => state.deleteCategory);
  const changeStateCategory = categoryStore(state => state.changeStateCategory);
  const clearCategory = categoryStore(state => state.clearCategory);

  // Estadísticas para tarjetas al estilo de Tallas
  const stats = {
    total: Number(categoriesCounter ?? categoriesList.length ?? 0),
    active: categoriesList.filter(c => c.estado).length,
    inactive: categoriesList.filter(c => !c.estado).length,
  };

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargar la cantidad de categorias
  useEffect(() => {
    isLoadingCategory && getCategoriesCounter();
  }, [isLoadingCategory, getCategoriesCounter]);

  // Efecto para filtrar la tabla de categorias
  useEffect(() => {
    setTimeout(async () => {
      await getCategories(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //
  // Metodo para eliminar una categoria
  const handleDeleteCategory = (categoryId: number) => {
    deleteAlert(
      '¿Eliminar categoria?',
      'Se ha eliminado la categoria correctamente',
      '¿Estas seguro que deseas eliminar esta categoria?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteCategory(Number(categoryId))
    );
  };

  // Metodo para cambiar el estado de la categoria
  const handleChangeStateCategory = (id: number, data: boolean) => {
    changeStateCategory(id, !data);
  };

  // Metodo para obtener el formulario por arbir y enviar la categoria al formulario
  const handleShowModal = (id: number, type: string, data: any) => {
    setCategoryId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateCategory(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        handleDeleteCategory(id);
        break;
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Agregar, Detalles, modificar y eliminar)
  const handleCloseModal = async () => {
    setShowAddModal(false);
    setShowDetailsModal(false);
    setShowModifyModal(false);
    emptyTheCategoryRef();
    clearCategory();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Encabezado y botón de acción - estilo Tallas */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Gestión de Categorías
          </h1>
          <p className="text-gray-600 dark:text-purple-200 mt-2">
            Administra las categorías de tus productos
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-fuchsia-500/25"
        >
          <FaPlus />
          Nueva Categoría
        </button>
      </div>

      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
      </div>

      {/* Barra de búsqueda y toggle de vista */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <SearchBar
            placeholder="Buscar categorías..."
            type="text"
            ref={searchInputRef}
            action={() =>
              setSearchInput(searchInputRef.current ? searchInputRef.current.value : null)
            }
          />
        </div>
        <div className="flex gap-2 bg-gray-100 dark:bg-purple-900/30 rounded-xl p-1 w-fit ml-auto">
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

      {/* Sección antigua de Agregar queda redundante con el botón superior */}

      {/* Seccion para el contenido dinamico del modulo */}
      <DinamicContentSection>
        {/* Vista dinámica: grid de cards o tabla */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {!isLoadingCategory &&
              categoriesList.map(cat => (
                <CategoryCard
                  key={String(cat.codigo_categoria)}
                  category={{
                    id: String(cat.codigo_categoria),
                    codigo_categoria: String(cat.codigo_categoria),
                    nombre: cat.nombre,
                    descripcion: cat.descripcion_ca,
                    estado: cat.estado ? 'activo' : 'inactivo',
                  } as any}
                  onView={id => handleShowModal(Number(id), 'details', null)}
                  onEdit={id => handleShowModal(Number(id), 'modify', null)}
                  onDelete={id => handleDeleteCategory(Number(id))}
                />
              ))}
            {isLoadingCategory && <LoadingSpinner />}
          </div>
        ) : (
          <TableSection>
            {isLoadingCategory ? (
              <LoadingSpinner />
            ) : (
              categoriesList.length > 0 && (
                <CategoryTable
                  data={categoriesList}
                  order={orderTable}
                  setOrder={setOrderTable}
                  handleShowModal={handleShowModal}
                />
              )
            )}
          </TableSection>
        )}

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={categoriesCounter} />
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      {showAddModal && (
        <AddCategoryForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
      )}

      {categoryId && showDetailsModal && (
        <DetailsCategoryForm
          categoryId={categoryId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {categoryId && showModifyModal && (
        <ModifyCategoryForm
          categoryId={categoryId}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default CategoryPage;

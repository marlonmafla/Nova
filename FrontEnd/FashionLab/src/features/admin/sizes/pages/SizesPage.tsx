// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Sizes
import { useEmptyTheSizesRef } from '@/features/admin/sizes/hooks/useEmptyTheSizesRef';
import SizesTable from '../components/tables/SizesTable';
// import AddSizeForm from '@/features/admin/sizes/components/forms/AddSizesForm';
import DetailsSizeForm from '@/features/admin/sizes/components/forms/DetailsSizesForm';
import ModifySizeForm from '@/features/admin/sizes/components/forms/ModifySizesForm';
import { sizesStore } from '@/features/admin/sizes/context/SizesStoreNew';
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
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
import LoadingSpinner from '@/shared/components/loading/LoadingSpinner';
import TableSkeleton from '@/shared/components/loading/TableSkeleton';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { paginationStore } from '@/shared/context/paginationStore';
import { FaPlus, FaBox, FaChartLine, FaTh, FaList } from 'react-icons/fa';
import SizeCard from '@/features/admin/sizes/components/SizeCard';

const SizesPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el Id del tamaño
  const [sizeId, setSizeId] = useState<string | null>(null);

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
  const emptyTheSizesRef = useEmptyTheSizesRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const sizesCounter = sizesStore(state => state.sizesCounter);
  const sizesList = sizesStore(state => state.sizesList);
  const isLoadingSizes = sizesStore(state => state.isLoadingSizes);
  const errorMessageSizes = sizesStore(state => state.errorMessageSizes);
  const clearError = sizesStore(state => state.clearError);

  // Metodos
  const getSizesCounter = sizesStore(state => state.getSizesCounter);
  const getSizes = sizesStore(state => state.getSizes);
  const deleteSize = sizesStore(state => state.deleteSize);
  const changeStateSize = sizesStore(state => state.changeStateSize);
  const clearSize = sizesStore(state => state.clearSize);

  // Estadísticas básicas para UI (similar a Categorías)
  const stats = {
    total: Number(sizesCounter ?? sizesList.length ?? 0),
    active: sizesList.filter(s => s.state).length,
    inactive: sizesList.filter(s => !s.state).length,
  };

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargqr la cantidad de tamaños
  useEffect(() => {
    isLoadingSizes && getSizesCounter();
  }, [isLoadingSizes, getSizesCounter]);

  // Efecto para filtrar la tabla de tamaños
  useEffect(() => {
    const timer = setTimeout(async () => {
      await getSizes();
    }, 500);
    return () => clearTimeout(timer);
  }, [orderTable, searchInput, pagination]);

  // Mostrar alerta si ocurre error cargando
  useEffect(() => {
    if (errorMessageSizes) {
      errorAlert('Error al cargar tallas', errorMessageSizes, () => '');
      clearError();
    }
  }, [errorMessageSizes, clearError]);

  // ========== HANDLERS ========== //
  // Metodo para eliminar un tamaño
  const handleDeleteSize = (size_id: string) => {
    deleteAlert(
      '¿Eliminar tamaño?',
      'Se ha eliminado el tamaño correctamente',
      '¿Estas seguro que deseas eliminar este tamaño?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteSize(Number(size_id))
    );
  };

  // Metodo para cambiar el estado del tamaño
  const handleChangeStateSize = (id: string, data: boolean) => {
    changeStateSize(id, !data);
  };

  // Metodo para obtener el formulario por arbir y enviar el tamaño al formulario
  const handleShowModal = (id: string, type: string, data: any) => {
    setSizeId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateSize(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        handleDeleteSize(id);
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
    emptyTheSizesRef();
    clearSize();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Encabezado al estilo de Categorías */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Gestión de Tallas
          </h1>
          <p className="text-gray-600 dark:text-purple-200 mt-2">
            Administra las tallas de tus productos
          </p>
        </div>

        <button
          onClick={() => {
            setSizeId('0');
            setShowModifyModal(true);
          }}
          className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-fuchsia-500/25"
        >
          <FaPlus />
          Nueva Talla
        </button>
      </div>

      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/80 dark:bg-gradient-to-br dark:from-[#1f1c2c]/90 dark:to-[#928DAB]/90 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-purple-300/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-purple-200 text-sm">Total Tallas</p>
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
              <p className="text-gray-600 dark:text-purple-200 text-sm">Tallas Activas</p>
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
              <p className="text-gray-600 dark:text-purple-200 text-sm">Tallas Inactivas</p>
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
            placeholder="Buscar tallas..."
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

      {/* Seccion para el contenido dinamico del modulo */}
      <DinamicContentSection>
        {/* Sección para tabla o grid de tarjetas */}
        {viewMode === 'list' ? (
          <TableSection>
            {isLoadingSizes ? (
              <div className="p-2">
                <TableSkeleton rows={8} columns={6} />
              </div>
            ) : sizesList.length > 0 ? (
              <SizesTable
                data={sizesList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            ) : (
              <div className="text-center py-12 border rounded-xl border-gray-200 dark:border-purple-300/20 bg-white/40 dark:bg-purple-900/10">
                <div className="text-4xl mb-2">📏</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-purple-100 mb-1">No hay tallas registradas</h3>
                <p className="text-gray-600 dark:text-purple-200 mb-4">Agrega tu primera talla para empezar.</p>
                <AddButton
                  text="Agregar"
                  icon="gravity-ui:circle-plus"
                  action={() => {
                    setSizeId('0');
                    setShowModifyModal(true);
                  }}
                />
              </div>
            )}
          </TableSection>
        ) : (
          <div>
            {isLoadingSizes ? (
              <div className="p-2">
                <TableSkeleton rows={8} columns={6} />
              </div>
            ) : (
              (() => {
                const term = (searchInput || '').trim().toLowerCase();
                const filtered = sizesList.filter(s => {
                  const name = (s.name || '').toLowerCase();
                  const desc = (s.description || '').toLowerCase();
                  return !term || name.includes(term) || desc.includes(term);
                });
                return filtered.length === 0 ? (
                  <div className="text-center py-12 border rounded-xl border-gray-200 dark:border-purple-300/20 bg-white/40 dark:bg-purple-900/10">
                    <div className="text-4xl mb-2">📏</div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-purple-100 mb-1">No se encontraron tallas</h3>
                    <p className="text-gray-600 dark:text-purple-200 mb-4">Ajusta tu búsqueda o crea una nueva talla.</p>
                    <AddButton
                      text="Agregar"
                      icon="gravity-ui:circle-plus"
                      action={() => {
                        setSizeId('0');
                        setShowModifyModal(true);
                      }}
                    />
                  </div>
                ) : (
                  <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filtered.map(size => (
                      <SizeCard
                        key={String(size.id)}
                        size={size}
                        onView={(id) => handleShowModal(id, 'details', null)}
                        onEdit={(id) => handleShowModal(id, 'modify', null)}
                        onDelete={(id) => handleShowModal(id, 'delete', null)}
                      />
                    ))}
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={sizesCounter} />
          {/* <span>
            <select ref={pagesNumberRef} onChange={handleChangePage}>
            <option defaultValue={6}>6</option>
            <option value="5">5</option>
            <option value="10">10</option>
            </select>
            </span> */}
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      {/* Flujo de creación integrado en ModifySizeForm usando mode="create" */}

      {sizeId && sizeId !== '0' && showDetailsModal && (
        <DetailsSizeForm
          codigo_tallas={sizeId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {showModifyModal && (
        <ModifySizeForm
          codigo_tallas={sizeId ?? '0'}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
          mode={sizeId === '0' ? 'create' : 'edit'}
        />
      )}
    </>
  );
};

export default SizesPage;

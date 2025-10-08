// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Payments
import { useEmptyTheProvidersRef } from '@/features/admin/providers/hooks/useEmptyTheProvidersRef';
import ProvidersTable from '@/features/admin/providers/components/tables/ProvidersTable';
import AddProviderForm from '@/features/admin/providers/components/forms/AddProviderForm';
import DetailsProviderForm from '@/features/admin/providers/components/forms/DetailsProviderForm';
import ModifyProviderForm from '@/features/admin/providers/components/forms/ModifyProviderForm';
import { providersStore } from '@/features/admin/providers/context/providersStore';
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
import { paginationStore } from '@/shared/context/paginationStore';

const ProvidersPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el Id del proveedor
  const [providerId, setProviderId] = useState<number | null>(null);

  // Estado para manejar el ordenamiento de la tabla
  const [orderTable, setOrderTable] = useState('');
  // Estado para manejar la busqueda de la tabla
  const [searchInput, setSearchInput] = useState<string | null>(null);

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);

  // ========== HOOKS ========== //
  // Referencia para la busqueda de la tabla
  const emptyTheProvidersRef = useEmptyTheProvidersRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const providersCounter = providersStore(state => state.providersCounter);
  const providersList = providersStore(state => state.providersList);
  const isLoadingProviders = providersStore(state => state.isLoadingProviders);
  // const errorMessageProviders = providersStore(state => state.errorMessageProviders);

  // Metodos
  const getProvidersCounter = providersStore(state => state.getProvidersCounter);
  const getProviders = providersStore(state => state.getProviders);
  const deleteProvider = providersStore(state => state.deleteProvider);
  const changeStateProvider = providersStore(state => state.changeStateProvider);
  const clearProvider = providersStore(state => state.clearProvider);

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargqr la cantidad de proveedores
  useEffect(() => {
    isLoadingProviders && getProvidersCounter();
  }, [isLoadingProviders, getProvidersCounter]);

  // Efecto para filtrar la tabla de proveedores
  useEffect(() => {
    setTimeout(async () => {
      await getProviders(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //
  // Metodo para eliminar un proveedor
  const handleDeleteProvider = (provider_id: number) => {
    deleteAlert(
      '¿Eliminar proveedor?',
      'Se ha eliminado el proveedor correctamente',
      '¿Estas seguro que deseas eliminar este proveedor?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteProvider(Number(provider_id))
    );
  };

  // Metodo para cambiar el estado del proveedor
  const handleChangeStateProvider = (id: number, data: boolean) => {
    changeStateProvider(id, !data);
  };

  // Metodo para obtener el formulario por arbir y enviar el proveedor al formulario
  const handleShowModal = (id: number, type: string, data: any) => {
    setProviderId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateProvider(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        handleDeleteProvider(id);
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
    emptyTheProvidersRef();
    clearProvider();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Proveedores</h2>
        <FloatingCounter counter={providersCounter} />
      </TitleSection>

      {/* Seccion para la barra de busqueda */}
      <SearchSection>
        <SearchBar
          placeholder="🔎 Buscar..."
          type="text"
          ref={searchInputRef}
          action={() =>
            setSearchInput(searchInputRef.current ? searchInputRef.current.value : null)
          }
        />
      </SearchSection>

      {/* Seccion para el boton de agregar */}
      <AddSection>
        <AddButton
          text="Agregar"
          icon="gravity-ui:circle-plus"
          action={() => setShowAddModal(true)}
        />
      </AddSection>

      {/* Seccion para el contenido dinamico del modulo */}
      <DinamicContentSection>
        {/* Seccion para la tabla */}
        <TableSection>
          {isLoadingProviders ? (
            <LoadingSpinner />
          ) : (
            providersList.length > 0 && (
              <ProvidersTable
                data={providersList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={providersCounter} />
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
      {showAddModal && (
        <AddProviderForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
      )}

      {providerId && showDetailsModal && (
        <DetailsProviderForm
          providerId={providerId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {providerId && showModifyModal && (
        <ModifyProviderForm
          providerId={providerId}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default ProvidersPage;

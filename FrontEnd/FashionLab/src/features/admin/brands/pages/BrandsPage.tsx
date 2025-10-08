// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Brands
import { useEmptyTheBrandsRef } from '@/features/admin/brands/hooks/useEmptyTheBrandsRef';
import BrandsTable from '@/features/admin/brands/components/tables/BrandsTable';
import AddBrandForm from '@/features/admin/brands/components/forms/AddBrandsForm';
import DetailsBrandForm from '@/features/admin/brands/components/forms/DetailsBrandsForm';
import ModifyBrandForm from '@/features/admin/brands/components/forms/ModifyBrandsForm';
import { brandsStore } from '@/features/admin/brands/context/BrandsStore';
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

const BrandsPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el Id de la marca
  const [brandId, setBrandId] = useState<number | null>(null);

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
  const emptyTheBrandsRef = useEmptyTheBrandsRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const brandsCounter = brandsStore(state => state.brandsCounter);
  const brandsList = brandsStore(state => state.brandsList);
  const isLoadingBrands = brandsStore(state => state.isLoadingBrands);
  // const errorMessageBrands = brandsStore(state => state.errorMessageBrands);

  // Metodos
  const getBrandsCounter = brandsStore(state => state.getBrandsCounter);
  const getBrands = brandsStore(state => state.getBrands);
  const deleteBrand = brandsStore(state => state.deleteBrand);
  const changeStateBrand = brandsStore(state => state.changeStateBrand);
  const clearBrand = brandsStore(state => state.clearBrand);

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargar la cantidad de marcas
  useEffect(() => {
    isLoadingBrands && getBrandsCounter();
  }, [isLoadingBrands, getBrandsCounter]);

  // Efecto para filtrar la tabla de marcas
  useEffect(() => {
    setTimeout(async () => {
      await getBrands(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //
  // Metodo para eliminar una marca
  const handleDeleteBrand = (brand_id: number) => {
    deleteAlert(
      '¿Eliminar marca?',
      'Se ha eliminado la marca correctamente',
      '¿Estas seguro que deseas eliminar esta marca?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteBrand(Number(brand_id))
    );
  };

  // Metodo para cambiar el estado de la marca
  const handleChangeStateBrand = (id: number, data: boolean) => {
    changeStateBrand(id, !data);
  };

  // Metodo para obtener el formulario para abrir y enviar la marca al formulario
  const handleShowModal = (id: number, type: string, data: any) => {
    setBrandId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateBrand(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        handleDeleteBrand(id);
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
    emptyTheBrandsRef();
    clearBrand();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Brands</h2>
        <FloatingCounter counter={brandsCounter} />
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
          {isLoadingBrands ? (
            <LoadingSpinner />
          ) : (
            brandsList.length > 0 && (
              <BrandsTable
                data={brandsList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={brandsCounter} />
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
        <AddBrandForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
      )}

      {brandId && showDetailsModal && (
        <DetailsBrandForm
          codigo_marcas={brandId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {brandId && showModifyModal && (
        <ModifyBrandForm
          codigo_marcas={brandId}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default BrandsPage;

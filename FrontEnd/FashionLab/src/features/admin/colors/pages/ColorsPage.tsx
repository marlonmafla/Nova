// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Colors
import { useEmptyTheColorsRef } from '@/features/admin/colors/hooks/useEmptyTheColorsRef';
import ColorsTable from '@/features/admin/colors/components/tables/ColorsTable';
import AddColorForm from '@/features/admin/colors/components/forms/AddColorsFormSimple';
import DetailsColorForm from '@/features/admin/colors/components/forms/DetailsColorsForm';
import ModifyColorForm from '@/features/admin/colors/components/forms/ModifyColorsForm';
import { colorsStore } from '@/features/admin/colors/context/colorsStore';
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

const ColorsPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el Id del color
  const [colorId, setColorId] = useState<number | null>(null);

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
  const emptyTheColorsRef = useEmptyTheColorsRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const colorsCounter = colorsStore(state => state.colorsCounter);
  const colorsList = colorsStore(state => state.colorsList);
  const isLoadingColors = colorsStore(state => state.isLoadingColors);
  // const errorMessageColors = colorsStore(state => state.errorMessageColors);

  // Metodos
  const getColorsCounter = colorsStore(state => state.getColorsCounter);
  const getColors = colorsStore(state => state.getColors);
  const deleteColor = colorsStore(state => state.deleteColor);
  const changeStateColor = colorsStore(state => state.changeStateColor);
  const clearColor = colorsStore(state => state.clearColor);

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargqr la cantidad de colores
  useEffect(() => {
    isLoadingColors && getColorsCounter();
  }, [isLoadingColors, getColorsCounter]);

  // Efecto para filtrar la tabla de colores
  useEffect(() => {
    setTimeout(async () => {
      await getColors(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //
  // Metodo para eliminar un color
  const handleDeleteColor = (color_id: number | string) => {
    deleteAlert(
      '¿Eliminar color?',
      'Se ha eliminado el color correctamente',
      '¿Estas seguro que deseas eliminar este color?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteColor(typeof color_id === 'string' ? color_id : String(color_id))
    );
  };

  // Metodo para cambiar el estado del color
  const handleChangeStateColor = (id: number, data: boolean) => {
    changeStateColor(id, !data);
  };

  // Metodo para obtener el formulario por arbir y enviar el color al formulario
  const handleShowModal = (id: number, type: string, data: any) => {
    setColorId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateColor(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        // Usa el id real del backend si viene en data
        handleDeleteColor(data ?? id);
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
    emptyTheColorsRef();
    clearColor();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Colors</h2>
        <FloatingCounter counter={colorsCounter} />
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
          {isLoadingColors ? (
            <LoadingSpinner />
          ) : (
            colorsList.length > 0 && (
              <ColorsTable
                data={colorsList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={colorsCounter} />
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
        <AddColorForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
      )}

      {colorId && showDetailsModal && (
        <DetailsColorForm
          codigo_color={colorId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {colorId && showModifyModal && (
        <ModifyColorForm
          codigo_color={colorId}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default ColorsPage;

// React
import { RefObject, useEffect, useRef, useState } from 'react';
// React-Router
import { useNavigate } from 'react-router-dom';
// React-PDF
import { pdf } from '@react-pdf/renderer';
// Purchases
import PurchasesTable from '@/features/admin/purchases/components/tables/PurchasesTable';
import DetailsPurchaseForm from '@/features/admin/purchases/components/forms/DetailsPurchaseForm';
import { purchasesStore } from '@/features/admin/purchases/context/purchasesStore';
import { useEmptyThePurchasesRef } from '@/features/admin/purchases/hooks/useEmptyThePurchasesRef';
import GeneratePurchasesPDFTable from '@/features/admin/purchases/utils/GeneratePurchasesPDFTable';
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
import { enumPurchasesState } from '@/shared/interfaces/enums/enumPurchasesState';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import LoadingSpinner from '@/shared/components/loading/LoadingSpinner';
import { paginationStore } from '@/shared/context/paginationStore';

const PurchasesPage = () => {
  // ========== USESTATE ========== //
  // Estado para guardar el codigo de la compra
  const [purchaseCode, setPurchaseCode] = useState<number | null>(null);

  // Estado para manejar el ordenamiento de la tabla
  const [orderTable, setOrderTable] = useState('');
  // Estado para manejar la busqueda de la tabla
  const [searchInput, setSearchInput] = useState<string | null>(null);

  // Estado para mostrar las ventanas modales
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // ========== HOOKS ========== //
  // Hook para manejar las referencia para la busqueda de la tabla
  const emptyThePurchasesRef = useEmptyThePurchasesRef();

  // Hook para navegar entre paginas
  const navigate = useNavigate();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const purchasesCounter = purchasesStore(state => state.purchasesCounter);
  const purchasesList = purchasesStore(state => state.purchasesList);
  const isLoadingPurchases = purchasesStore(state => state.isLoadingPurchases);
  // const errorMessagePurchases = purchasesStore(state => state.errorMessagePurchases);

  // Metodos
  const getPurchasesCounter = purchasesStore(state => state.getPurchasesCounter);
  const getPurchases = purchasesStore(state => state.getPurchases);
  const changeStatePurchase = purchasesStore(state => state.changeStatePurchase);
  const clearPurchase = purchasesStore(state => state.clearPurchase);

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargqr la cantidad de compras
  useEffect(() => {
    isLoadingPurchases && getPurchasesCounter();
  }, [isLoadingPurchases, getPurchasesCounter]);

  // Efecto para filtrar la tabla de compras
  useEffect(() => {
    setTimeout(async () => {
      await getPurchases(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //

  // Metodo para anular una compra
  const handleSetNullPurchase = (code: number, state: enumPurchasesState) => {
    if (!(state == enumPurchasesState.Realizada)) return;
    deleteAlert(
      '¿Anular compra?',
      'Se ha anulado la compra correctamente',
      '¿Estas seguro que deseas anular esta compra?',
      'Si, anular',
      '¡Anulado correctamente!',
      async () => await changeStatePurchase(code, enumPurchasesState.Anulada)
    );
  };

  // Metodo para generar el PDF de cada compra
  const handleGeneratePDF = async (code: number) => {
    const purchase = purchasesList.find(purchase => purchase.codigo_compra == code);

    if (!purchase) return;
    const blob = await pdf(<GeneratePurchasesPDFTable data={purchase} />).toBlob();
    const url = URL.createObjectURL(blob);
    window.open(url);

    setTimeout(() => {
      const link = document.createElement('a');
      link.href = url;
      link.download = `Compra-${purchase.codigo_compra}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1000);
  };

  // Metodo para obtener el formulario por arbir y enviar el pago al formulario
  const handleShowModal = (code: number, type: string, data: any) => {
    setPurchaseCode(code);

    switch (type) {
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'setNull':
        handleSetNullPurchase(code, data);
        break;
      case 'noActions':
        errorAlert('Acciones no disponibles', 'No hay acciones disponibles', () => '');
        break;
      case 'PDF':
        handleGeneratePDF(code);
        break;
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Detalles)
  const handleCloseModal = () => {
    setShowDetailsModal(false);
    emptyThePurchasesRef();
    setPurchaseCode(null);
    clearPurchase();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Compras</h2>
        <FloatingCounter counter={purchasesCounter} />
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
          action={() => navigate('addpurchase')}
        />
      </AddSection>

      {/* Seccion para el contenido dinamico del modulo */}
      <DinamicContentSection>
        {/* Seccion para la tabla */}
        <TableSection>
          {isLoadingPurchases ? (
            <LoadingSpinner />
          ) : (
            purchasesList.length > 0 && (
              <PurchasesTable
                data={purchasesList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={purchasesCounter} />
          {/* <span>
            <select ref={pagesNumberRef} onChange={handleChangePage}>
              <option defaultValue={10}>10</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </span> */}
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para el modal de ver detalles */}

      {purchaseCode && showDetailsModal && (
        <DetailsPurchaseForm
          purchaseCode={purchaseCode}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default PurchasesPage;

// React
import { RefObject, useEffect, useRef, useState } from 'react';
// React-PDF
import { pdf } from '@react-pdf/renderer';
// Payments
import { paymentsStore } from '@/features/admin/payments/context/paymentsStore';
import { useEmptyThePaymentsRef } from '@/features/admin/payments/hooks/useEmptyThePaymentsRef';
import PaymentsTable from '@/features/admin/payments/components/tables/PaymentsTable';
import AddPaymentForm from '@/features/admin/payments/components/forms/AddPaymentForm';
import DetailsPaymentForm from '@/features/admin/payments/components/forms/DetailsPaymentsForm';
import GeneratePaymentsPDFTable from '@/features/admin/payments/utils/GeneratePaymentsPDFTable';
// Shared
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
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
import LoadingSpinner from '@/shared/components/loading/LoadingSpinner';
import { paginationStore } from '@/shared/context/paginationStore';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const PaymentsPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el codigo del abono
  const [paymentCode, setPaymentCode] = useState<number | null>(null);

  // Estado para manejar el ordenamiento de la tabla
  const [orderTable, setOrderTable] = useState('');
  // Estado para manejar la busqueda de la tabla
  const [searchInput, setSearchInput] = useState<string | null>(null);

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // ========== HOOKS ========== //
  // Referencia para la busqueda de la tabla
  const emptyThePaymentsRef = useEmptyThePaymentsRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const paymentsCounter = paymentsStore(state => state.paymentsCounter);
  const paymentsList = paymentsStore(state => state.paymentsList);
  const isLoadingPayments = paymentsStore(state => state.isLoadingPayments);
  // const errorMessagePayments = paymentsStore(state => state.errorMessagePayments);

  // Metodos
  const getPaymentsCounter = paymentsStore(state => state.getPaymentsCounter);
  const getPayments = paymentsStore(state => state.getPayments);
  const acceptPayment = paymentsStore(state => state.acceptPayment);
  const rejectPayment = paymentsStore(state => state.rejectPayment);
  const cancellatePayment = paymentsStore(state => state.cancellatePayment);
  const clearPayment = paymentsStore(state => state.clearPayment);

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto para cargar la cantidad de abonos
  useEffect(() => {
    isLoadingPayments && getPaymentsCounter();
  }, [isLoadingPayments, getPaymentsCounter]);

  // Efecto para filtrar la tabla de abonos
  useEffect(() => {
    setTimeout(async () => {
      await getPayments(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //
  // Metodo para aceptar un abono
  const handleAcceptPayment = (code: number, data: any) => {
    if (data != 'Pendiente') return;
    deleteAlert(
      '¿Aceptar abono?',
      'Se ha aceptado el abono correctamente',
      '¿Estas seguro que deseas aceptar este abono?',
      'Si, aceptar',
      '¡Aceptado correctamente!',
      () => acceptPayment(code)
    );
  };

  // Metodo para rechazar un abono
  const handleRejectPayment = (code: number, data: any) => {
    if (data != 'Pendiente') return;
    deleteAlert(
      '¿Rechazar abono?',
      'Se ha rechazado el abono correctamente',
      '¿Estas seguro que deseas rechazar este abono?',
      'Si, rechazar',
      '¡Rechazado correctamente!',
      () => rejectPayment(code)
    );
  };

  // Metodo para rechazar un abono
  const handleCancellatePayment = (code: number, data: any) => {
    if (data == 'Anulado') return;
    deleteAlert(
      'Anular abono?',
      'Se ha anulado el abono correctamente',
      '¿Estas seguro que deseas anular este abono?',
      'Si, anular',
      '¡Anulado correctamente!',
      () => cancellatePayment(code)
    );
  };

  // Metodo para generar el PDF de cada compra
  const handleGeneratePDF = async (code: number) => {
    const purchase = paymentsList.find(purchase => purchase.codigo_abono == code);

    if (!purchase) return;
    const blob = await pdf(<GeneratePaymentsPDFTable data={purchase} />).toBlob();
    const url = URL.createObjectURL(blob);
    window.open(url);

    setTimeout(() => {
      const link = document.createElement('a');
      link.href = url;
      link.download = `Abono-${purchase.codigo_abono}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1000);
  };

  // Metodo para obtener el formulario por arbir y enviar el pago al formulario
  const handleShowModal = (code: number, type: string, data: any) => {
    setPaymentCode(code);

    switch (type) {
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'accept':
        handleAcceptPayment(code, data);
        break;
      case 'reject':
        handleRejectPayment(code, data);
        break;
      case 'cancellate':
        handleCancellatePayment(code, data);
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

  // Metodo para cerrar todas las modales de la tabla (Detalles, modificar y eliminar)
  const handleCloseModal = () => {
    setShowAddModal(false);
    setShowDetailsModal(false);
    emptyThePaymentsRef();
    clearPayment();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Abonos</h2>
        <FloatingCounter counter={paymentsCounter} />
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
          {isLoadingPayments ? (
            <LoadingSpinner />
          ) : (
            paymentsList.length > 0 && (
              <PaymentsTable
                data={paymentsList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={paymentsCounter} />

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
        <AddPaymentForm showAddModal={showAddModal} actionOnClose={() => setShowAddModal(false)} />
      )}

      {paymentCode && showDetailsModal && (
        <DetailsPaymentForm
          paymentsCode={paymentCode}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default PaymentsPage;

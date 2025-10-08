// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Shared
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
import TitleSection from '@/shared/components/bases/TitleSection';
import SearchSection from '@/shared/components/bases/SearchSection';
import AddSection from '@/shared/components/bases/AddSection';
import DinamicContentSection from '@/shared/components/bases/DinamicContentSection';
import TableSection from '@/shared/components/bases/TableSection';
import PaginationSection from '@/shared/components/bases/PaginationSection';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { ISelectOptions } from '@/shared/interfaces/selectInputs/ISelectOptions';
import { paginationStore } from '@/shared/context/paginationStore';
import { addAlert } from '@/shared/sweet/AddAlert';
import { formatDate } from '@/shared/hooks/formatDate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
// Orders
import { ISalesModel } from '@/features/admin/sales/interfaces/ISalesModel';
import { ISalesRef } from '@/features/admin/sales/interfaces/refs/ISalesRef';
import SalesTable from '@/features/admin/sales/components/tables/SalesTable';
import AddSaleForm from '@/features/admin/sales/components/forms/AddSaleForm';
import DetailsSaleForm from '@/features/admin/sales/components/forms/DetailsSaleForm';
import { useSalesStore } from '@/shared/stores/salesStore';

const SalesPage = () => {
  // ========== USESTATE ========== //
  // Paginación global (alineada al patrón de Categorías)
  const pagination = paginationStore(state => state.pagination);
  const setPagination = paginationStore(state => state.setPagination);

  // Estado para el filtrado (Busqueda) en la tabla
  const [globalFilter, setGlobalFilter] = useState('');

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Estado para guardar el pedido que se mostrara en el formulario
  const [sale, setSale] = useState<ISalesModel | null>(null);

  // Store de ventas
  const { sales } = useSalesStore();

  // Contador de registros de la tabla
  // const [floatingCounter, setFloatingCounter] = useState(0);

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // Referencia para la cantidad de registros a mostrar en la tabla
  const pageOptions: ISelectOptions[] = [
    { id: '5', displayName: '5' },
    { id: '6', displayName: '6' },
    { id: '10', displayName: '10' },
  ];

  // Referencias para los campos de los pedidos en el formulario
  const salesRef: ISalesRef = {
    codigo_venta: useRef<HTMLInputElement | null>(null),
    id_cliente: useRef<HTMLSelectElement | null>(null),
    tipo_venta: useRef<HTMLSelectElement | null>(null),
    fecha_venta: useRef<HTMLInputElement | null>(null),
    total: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };

  // ========== USEEFFECT ========== //
  // Efecto para llenar los campos del formulario al agregarse un pedido
  useEffect(() => {
    sale && fillOutTheRefs(sale);
  }, [sale]);

  // ========== HANDLERS ========== //
  // Metodo para cambiar la cantidad de registros a mostrar en la tabla
  const handleChangePage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = Number(e.target.value);
    // pageIndex debe ser 0-based para TanStack Table
    setPagination({ pageIndex: 0, pageSize: selectedValue });
  };

  // Metodo para escuchar el input de busqueda y pararlo a la tabla para hacer la busqueda
  const handleSearchInTable = () => {
    setTimeout(() => {
      searchInputRef.current && setGlobalFilter(searchInputRef.current.value);
    }, 300);
  };

  // Metodo para controlador los datos del formulario de agregar
  const handleAddSale = () => {
    if (handleValidateData()) {
      addAlert('¡Agregado!', 'Venta agregada correctamente', () => {
        console.log(salesRef.codigo_venta.current?.value);
      });
      setTimeout(() => {
        setShowAddModal(false);
      }, 300);
    }

  };

  const handleValidateData = () => {
    // Validaciones para saber si los campos estan llenos
    if (!requiredValidate(salesRef.id_cliente.current?.value.trim()))
      return errorAlert('Error al modificar', 'El cliente es obligatorio', () => '');
    if (!requiredValidate(salesRef.tipo_venta.current?.value.trim()))
      return errorAlert('Error al modificar', 'El tipo de venta es obligatorio', () => '');
    return true;
  };

  // Metodo para obtener el formulario por arbir y enviar el pedido al formulario
  const handleShowModal = (id: number, type: string) => {
    const sale = getSaleById(id);
    setSale(sale);

    switch (type) {
      case 'changeState':
        console.log('Prueba de boton');
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Detalles, modificar y eliminar)
  const handleCloseModal = () => {
    setShowDetailsModal(false);
    emptyTheRefs();
    setSale(null);
  };

  // ========== Metodos ========== //
  // Metodo para obtener una venta por su id
  const getSaleById = (id: number) =>
    sales.find(element => element.codigo_venta === id) || null;

  // Metodo para llenar las referencias de providerRef con los datos de la venta
  const fillOutTheRefs = (sale: ISalesModel) => {
    salesRef.codigo_venta.current &&
      (salesRef.codigo_venta.current.value = String(sale.codigo_venta) ?? null);
    salesRef.id_cliente.current &&
      (salesRef.id_cliente.current.value = String(sale.id_cliente) ?? null);
    salesRef.tipo_venta.current &&
      (salesRef.tipo_venta.current.value = String(sale.tipo_venta) ?? null);
    salesRef.fecha_venta.current &&
      (salesRef.fecha_venta.current.value = String(formatDate(sale.fecha_venta)) ?? null);
    salesRef.total.current && (salesRef.total.current.value = String(sale.total) ?? null);
    salesRef.estado.current && (salesRef.estado.current.value = String(sale.estado) ?? null);
  };

  // Metodo para vaciar las referencias de providerRef con los datos del proveedor
  const emptyTheRefs = () => {
    salesRef.codigo_venta.current && (salesRef.codigo_venta.current.value = '');
    salesRef.id_cliente.current && (salesRef.id_cliente.current.value = '');
    salesRef.tipo_venta.current && (salesRef.tipo_venta.current.value = '');
    salesRef.fecha_venta.current && (salesRef.fecha_venta.current.value = '');
    salesRef.total.current && (salesRef.total.current.value = '');
    salesRef.estado.current && (salesRef.estado.current.value = '');
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Ventas</h2>
        <FloatingCounter counter={sales.length} />
      </TitleSection>

      {/* Seccion para la barra de busqueda */}
      <SearchSection>
        <SearchBar
          placeholder="🔎 Buscar..."
          type="text"
          ref={searchInputRef}
          action={handleSearchInTable}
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
          <SalesTable
            salesData={sales}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            pagination={pagination}
            setPagination={setPagination}
            handleShowModal={handleShowModal}
          />
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={sales.length} />
          <span>
            <SelectInput id="sales-page-size" options={pageOptions} action={handleChangePage} />
          </span>
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      <AddSaleForm
        salesRef={salesRef}
        showAddModal={showAddModal}
        action={handleAddSale}
        actionOnClose={() => setShowAddModal(false)}
      />

      <DetailsSaleForm
        salesRef={salesRef}
        showDetailsModal={showDetailsModal}
        actionOnClose={handleCloseModal}
      />
    </>
  );
};
export default SalesPage;

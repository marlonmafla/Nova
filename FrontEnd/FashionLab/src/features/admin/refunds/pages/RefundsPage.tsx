// React
import { RefObject, useEffect, useRef, useState } from 'react';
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
// Refunds
import { IRefundsModel } from '@/features/admin/refunds/interfaces/IRefundsModel';
import { IRefundsRef } from '@/features/admin/refunds/interfaces/refs/IRefundsRef';
import RefundsTable from '@/features/admin/refunds/components/tables/RefundsTable';
import AddRefundForm from '@/features/admin/refunds/components/forms/AddRefundForm';
import DetailsRefundForm from '@/features/admin/refunds/components/forms/DetailsRefundForm';
import { enumRefundsState } from '../interfaces/DTO/enumRefundsState';
import { addAlert } from '@/shared/sweet/AddAlert';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';



const RefundsPage = () => {
  // ========== USESTATE ========== //
  // Estado para la paginacion de la tabla
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  // Estado para el filtrado (Busqueda) en la tabla
  const [globalFilter, setGlobalFilter] = useState('');

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Estado para guardar el provedor que se mostrara en el formulario
  const [refund, setRefund] = useState<IRefundsModel | null>(null);

  // Contador de registros de la tabla
  // const [floatingCounter, setFloatingCounter] = useState(0);

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // Referencia para la cantidad de registros a mostrar en la tabla
  const pagesNumberRef: RefObject<HTMLSelectElement | null> = useRef(null);

  // Referencias para los campos de los proveedores en el formulario
  const refundsRef: IRefundsRef = {
    codigo_devolucion: useRef<HTMLInputElement | null>(null),
    codigo_venta: useRef<HTMLSelectElement | null>(null),
     codigo_venta_details: useRef<HTMLInputElement | null>(null),
    fecha_devolucion: useRef<HTMLInputElement | null>(null),
    total: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };

  // ========== USEEFFECT ========== //
  // Efecto para llenar los campos del formulario al agregarse un proveedor
  useEffect(() => {
    refund && fillOutTheRefs(refund);
  }, [refund]);

  // ========== HANDLERS ========== //
  // Metodo para cambiar la cantidad de registros a mostrar en la tabla
  const handleChangePage = () => {
    if (pagesNumberRef.current) {
      const selectedValue = Number(pagesNumberRef.current.value);
      setPagination({ ...pagination, pageSize: selectedValue });
    }
  };

  // Metodo para escuchar el input de busqueda y pararlo a la tabla para hacer la busqueda
  const handleSearchInTable = () => {
    setTimeout(() => {
      searchInputRef.current && setGlobalFilter(searchInputRef.current.value);
    }, 300);
  };

  // Metodo para controlador los datos del formulario de agregar
  const handleAddProvider = () => {
    if (handleValidateData()) {
      addAlert(
        '¡Agregado correctamente!',
        'Se ha agregado la devolucion correctamente',
        handleCloseModal
      );
    }
  };
  const handleSetNullRefund = (id: number) => {
      deleteAlert(
        '¿Anular devolucion?',
        'Se ha anulado la devolucion correctamente',
        '¿Estas seguro que deseas anular esta devolucion?',
        'Si, anular',
        '¡Anulado correctamente!',
        () => console.log(id)
      );
    };


  // Metodo para obtener el formulario por arbir y enviar el proveedor al formulario
  const handleShowModal = (id: number, type: string) => {
    const refund = getRefundById(id);
    setRefund(refund);

    switch (type) {
      case 'changeState':
        console.log('Prueba de boton');
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'setNull':
        handleSetNullRefund(id)
        break;
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Detalles, modificar y eliminar)
  const handleCloseModal = () => {
    setShowDetailsModal(false);
    emptyTheRefs();
    setRefund(null);
  };

  // ========== Metodos ========== //
  // Metodo para obtener un proveedor por su id
  const getRefundById = (id: number) =>
    refundData.find(element => element.codigo_devolucion === id) || null;

  // Metodo para llenar las referencias de providerRef con los datos del proveedor
  const fillOutTheRefs = (provider: IRefundsModel) => {
    refundsRef.codigo_devolucion.current &&
      (refundsRef.codigo_devolucion.current.value = String(provider.codigo_devolucion) ?? null);
    refundsRef.codigo_venta.current &&
      (refundsRef.codigo_venta.current.value = String(provider.codigo_venta) ?? null);
    refundsRef.fecha_devolucion.current &&
      (refundsRef.fecha_devolucion.current.value = String(provider.fecha_devolucion) ?? null);
    refundsRef.total.current &&
      (refundsRef.total.current.value = String(provider.total) ?? null);
    refundsRef.estado.current &&
      (refundsRef.estado.current.value =  String(provider.estado) ?? null);
    refundsRef.estado.current &&
      (refundsRef.estado.current.value = String(provider.estado) ?? null);
  };
  

  

  // Metodo para vaciar las referencias de providerRef con los datos del proveedor
  const emptyTheRefs = () => {
    refundsRef.codigo_devolucion.current && (refundsRef.codigo_devolucion.current.value = '');
    refundsRef.codigo_venta.current && (refundsRef.codigo_venta.current.value = '');
    refundsRef.fecha_devolucion.current && (refundsRef.fecha_devolucion.current.value = '');
    refundsRef.total.current && (refundsRef.total.current.value = '');
    refundsRef.estado.current && (refundsRef.estado.current.value = '');
  };


  const handleValidateData = () => {
      console.log(refundsRef.codigo_venta.current?.value);
      // Validaciones para saber si los campos estan llenos
      if (!requiredValidate(refundsRef.codigo_venta.current?.value.trim()))
        return errorAlert('Error al modificar', 'El codigo venta es obligatorio', () => '');
      return true;
    };


  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Devoluciónes</h2>
        <FloatingCounter />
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
          <RefundsTable
            refundsData={refundData}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            pagination={pagination}
            setPagination={setPagination}
            handleShowModal={handleShowModal}
          />
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination
            pagination={pagination}
            setPagination={setPagination}
            totalPages={Math.ceil(refundData.length / pagination.pageSize)}
          />
          <span>
            <select ref={pagesNumberRef} onChange={handleChangePage}>
              <option defaultValue={6}>6</option>
              <option value="5">5</option>
              <option value="10">10</option>
            </select>
          </span>
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      <AddRefundForm
        refundsRef={refundsRef}
        showAddModal={showAddModal}
        action={handleAddProvider}
        actionOnClose={() => setShowAddModal(false)}
      />

      <DetailsRefundForm
        refundsRef={refundsRef}
        showDetailsModal={showDetailsModal}
        actionOnClose={handleCloseModal}
      />
    </>
  );
};


export default RefundsPage;

const refundData: IRefundsModel[] = [
  {
    codigo_devolucion: 10,
    codigo_venta: 12345,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 1575,
    estado: enumRefundsState.Realizada,
  },
   {
    codigo_devolucion: 11,
    codigo_venta: 12345,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 117753,
    estado: enumRefundsState.Realizada,
  },
   {
    codigo_devolucion: 12,
    codigo_venta: 12345,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 112213,
    estado: enumRefundsState.Realizada,
  },
   {
    codigo_devolucion: 13,
    codigo_venta: 12345,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 1121213,
    estado: enumRefundsState.Anulada,
  },
   {
    codigo_devolucion: 14,
    codigo_venta: 12345,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 1352352,
    estado: enumRefundsState.Realizada,
  },
   {
    codigo_devolucion: 15,
    codigo_venta: 1222425,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 11233,
    estado: enumRefundsState.Realizada,
  },
   {
    codigo_devolucion: 16,
    codigo_venta: 123242,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 11233,
    estado: enumRefundsState.Anulada,
  },
   {
    codigo_devolucion: 17,
    codigo_venta: 123242,
    fecha_devolucion: new Date('01-01-2025 10:30'),
    total: 11233,
    estado: enumRefundsState.Realizada,
  },
  
  
];

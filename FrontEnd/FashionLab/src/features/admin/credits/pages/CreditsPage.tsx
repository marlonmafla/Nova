// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Shared
import TitleSection from '@/shared/components/bases/TitleSection';
import SearchSection from '@/shared/components/bases/SearchSection';
import DinamicContentSection from '@/shared/components/bases/DinamicContentSection';
import TableSection from '@/shared/components/bases/TableSection';
import PaginationSection from '@/shared/components/bases/PaginationSection';
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
// Refunds
import { IRefundsModel } from '@/features/admin/refunds/interfaces/IRefundsModel';
import CreditsTable from '@/features/admin/credits/components/tables/CreditTable';
import DetailsCreditForm from '../components/forms/DetailsCreditForm';
import { ICreditsRef } from '../interfaces/refs/ICreditsRef';
import { ICreditsModel } from '../interfaces/ICreditsModel';
import { enumCreditsState } from '../interfaces/DTO/enumCreditsState ';


const CreditsPage = () => {
  // ========== USESTATE ========== //
  // Estado para la paginacion de la tabla
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  // Estado para el filtrado (Busqueda) en la tabla
  const [globalFilter, setGlobalFilter] = useState('');

  // Estado para mostrar las ventanas modales
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Estado para guardar el provedor que se mostrara en el formulario
  const [credit, setCredit] = useState<ICreditsModel | null>(null);

  // Contador de registros de la tabla
  // const [floatingCounter, setFloatingCounter] = useState(0);

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // Referencia para la cantidad de registros a mostrar en la tabla
  const pagesNumberRef: RefObject<HTMLSelectElement | null> = useRef(null);

  // Referencias para los campos de los refundes en el formulario
  const creditsRef: ICreditsRef = {
    codigo_cartera: useRef<HTMLInputElement | null>(null),
    codigo_venta: useRef<HTMLInputElement | null>(null),
    fecha_emision: useRef<HTMLInputElement | null>(null),
    saldo_pagar: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };

  // ========== USEEFFECT ========== //
  // Efecto para llenar los campos del formulario al agregarse un refund
  useEffect(() => {
    credit && fillOutTheRefs(credit);
  }, [credit]);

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
  const handleAddCredits = () => {
    console.log(creditsRef.codigo_cartera.current?.value);
  };


  // Metodo para obtener el formulario por arbir y enviar el refund al formulario
  const handleShowModal = (id: number, type: string) => {
    const credit = getRefundById(id);
    setCredit(credit);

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
    setCredit(null);
  };

  // ========== Metodos ========== //
  // Metodo para obtener un refund por su id
  const getRefundById = (id: number) =>
    CreditsData.find(element => element.codigo_cartera === id) || null;

  // Metodo para llenar las referencias de creditsRef con los datos del refund
  const fillOutTheRefs = (credits: ICreditsModel) => {
    creditsRef.codigo_cartera.current &&
      (creditsRef.codigo_cartera.current.value = String(credits.codigo_cartera) ?? null);
    creditsRef.codigo_venta.current &&
      (creditsRef.codigo_venta.current.value = String(credits.codigo_venta) ?? null);
    creditsRef.fecha_emision.current &&
      (creditsRef.fecha_emision.current.value = String(credits.fecha_emision) ?? null);
    creditsRef.saldo_pagar.current &&
      (creditsRef.saldo_pagar.current.value = String(credits.saldo_pagar) ?? null);
    creditsRef.estado.current &&
      (creditsRef.estado.current.value =  String(credits.estado) ?? null);
    creditsRef.estado.current &&
      (creditsRef.estado.current.value = String(credits.estado) ?? null);
  };

  // Metodo para vaciar las referencias de creditsRef con los datos del refund
  const emptyTheRefs = () => {
    creditsRef.codigo_cartera.current && (creditsRef.codigo_cartera.current.value = '');
    creditsRef.codigo_venta.current && (creditsRef.codigo_venta.current.value = '');
    creditsRef.fecha_emision.current && (creditsRef.fecha_emision.current.value = '');
    creditsRef.saldo_pagar.current && (creditsRef.saldo_pagar.current.value = '');
    creditsRef.estado.current && (creditsRef.estado.current.value = '');
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Carteras</h2>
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

      {/* Seccion para el contenido dinamico del modulo */}
      <DinamicContentSection>
        {/* Seccion para la tabla */}
        <TableSection>
          <CreditsTable
            creditsData={CreditsData}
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
            totalPages={Math.ceil(CreditsData.length / pagination.pageSize)}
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
    

      <DetailsCreditForm
        creditsRef={creditsRef}
        showDetailsModal={showDetailsModal}
        actionOnClose={handleCloseModal}
      />
    </>
  );
};

export default CreditsPage;

const CreditsData: ICreditsModel[] = [
  {
    codigo_cartera: 10,
    codigo_venta: 12345,
    fecha_emision: new Date('01-01-2022 10:30'),
    saldo_pagar: 1575,
    estado: enumCreditsState.Anulada,
  },
   {
    codigo_cartera: 11,
    codigo_venta: 12345,
    fecha_emision: new Date('01-01-2021 10:30'),
    saldo_pagar: 117753,
    estado: enumCreditsState.Anulada,
  },
   {
    codigo_cartera: 12,
    codigo_venta: 12345,
    fecha_emision: new Date('01-01-2025 10:30'),
    saldo_pagar: 112213,
    estado: enumCreditsState.Realizada,
  },
   {
    codigo_cartera: 13,
    codigo_venta: 12345,
    fecha_emision: new Date('01-01-2025 10:30'),
    saldo_pagar: 1121213,
    estado: enumCreditsState.Realizada,
  },
   {
    codigo_cartera: 14,
    codigo_venta: 12345,
    fecha_emision: new Date('01-01-2025 10:30'),
    saldo_pagar: 1352352,
    estado: enumCreditsState.Realizada,
  },
   {
    codigo_cartera: 15,
    codigo_venta: 1222425,
    fecha_emision: new Date('01-01-2025 10:30'),
    saldo_pagar: 11233,
    estado: enumCreditsState.Realizada,
  },
   {
    codigo_cartera: 16,
    codigo_venta: 123242,
    fecha_emision: new Date('01-01-2025 10:30'),
    saldo_pagar: 11233,
    estado: enumCreditsState.Realizada,
  },
   {
    codigo_cartera: 17,
    codigo_venta: 123242,
    fecha_emision: new Date('01-01-2025 10:30'),
    saldo_pagar: 11233,
    estado: enumCreditsState.Realizada,
  },
  
  
];

// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Shared
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
import { addAlert } from '@/shared/sweet/AddAlert';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
// Clients
import { IClientsModel } from '@/features/admin/clients/interfaces/IClientsModel';
import { IClientsRef } from '@/features/admin/clients/interfaces/refs/IClientsRef';
import ClientsTable from '@/features/admin/clients/components/tables/ClientsTable';
import AddClientForm from '@/features/admin/clients/components/forms/AddClientForm';
import DetailsClientForm from '@/features/admin/clients/components/forms/DetailsClientForm';
import ModifyClientForm from '@/features/admin/clients/components/forms/ModifyClientForm';
import { numberValidate } from '@/shared/hooks/validators/numberValidate';
import { emailValidate } from '@/shared/hooks/validators/emailValidate';


const ClientsPage = () => {
  // ========== USESTATE ========== //
  // Estado para la paginacion de la tabla
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  // Estado para el filtrado (Busqueda) en la tabla
  const [globalFilter, setGlobalFilter] = useState('');

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Estado para guardar el cliente que se mostrara en el formulario
  const [client, setClient] = useState<IClientsModel | null>(null);

  // Contador de registros de la tabla
  // const [floatingCounter, setFloatingCounter] = useState(0);

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // Referencia para la cantidad de registros a mostrar en la tabla
  const pagesNumberRef: RefObject<HTMLSelectElement | null> = useRef(null);

  // Referencias para los campos de los pedidos en el formulario
  const clientsRef: IClientsRef = {
    id_cliente: useRef<HTMLInputElement | null>(null),
    tipo_documento: useRef<HTMLSelectElement | null>(null),
    documento: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLInputElement | null>(null),
    apellido: useRef<HTMLInputElement | null>(null),
    telefono: useRef<HTMLInputElement | null>(null),
    correo: useRef<HTMLInputElement | null>(null),
    clave: useRef<HTMLInputElement | null>(null),
    avatar: useRef<HTMLInputElement | null>(null),
    saldo: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };

  // ========== USEEFFECT ========== //
  // Efecto para llenar los campos del formulario al agregarse un pedido
  useEffect(() => {
    client && fillOutTheRefs(client);
  }, [client]);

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
  const handleAddClient = () => {
    if (handleValidateData()) {
      addAlert('¡Agregado!', 'Cliente agregado correctamente', () => {
        console.log(clientsRef.id_cliente.current?.value);
      });
      setTimeout(() => {
        setShowAddModal(false);
      }, 300);
    }
  };

  // Metodo para controlador los datos del formulario de modificar
  const handleModifyClient = () => {
    if (handleValidateData()) {
      addAlert('¡Modificado!', 'Cliente modificado correctamente', () => {
        console.log(clientsRef.id_cliente.current?.value);
      });
      setTimeout(() => {
        setShowModifyModal(false);
      }, 300);
    }

  };
  const handleValidateData = () => {
    // Validaciones para saber si los campos estan llenos
    if (!requiredValidate(clientsRef.tipo_documento.current?.value.trim()))
      return errorAlert('Error al modificar', 'El tipo de documento es obligatorio', () => '');
    if (!requiredValidate(clientsRef.documento.current?.value.trim()))
      return errorAlert('Error al modificar', 'El documento es obligatorio', () => '');
    if (!requiredValidate(clientsRef.nombre.current?.value.trim()))
      return errorAlert('Error al modificar', 'El nombre es obligatorio', () => '');
    if (!requiredValidate(clientsRef.apellido.current?.value.trim()))
      return errorAlert('Error al modificar', 'El Apellido es obligatorio', () => '');
    if (!numberValidate(clientsRef.telefono.current?.value.trim()))
      return errorAlert('Error al modificar', 'El teléfono es invalido', () => '');
    if (!emailValidate(clientsRef.correo.current?.value.trim()))
      return errorAlert('Error al modificar', 'El correo es invalido', () => '');
    if (!requiredValidate(clientsRef.avatar.current?.value.trim()))
      return errorAlert('Error al modificar', 'El avatar es obligatorio', () => '');
    return true;
  };

  // Metodo para obtener el formulario por arbir y enviar el pedido al formulario
  const handleShowModal = (id: number, type: string) => {
    const client = getClientById(id);
    setClient(client);

    switch (type) {
      case 'changeState':
        console.log('Prueba de boton');
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        setShowDeleteModal(true);
        break;
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Detalles, modificar y eliminar)
  const handleCloseModal = () => {
    setShowDetailsModal(false);
    setShowModifyModal(false);
    setShowDeleteModal(false);
    emptyTheRefs();
    setClient(null);
  };

  // ========== Metodos ========== //
  // Metodo para obtener un pedido por su id
  const getClientById = (id: number) =>
    clientsData.find(element => element.id_cliente === id) || null;

  // Metodo para llenar las referencias de providerRef con los datos del pedido
  const fillOutTheRefs = (client: IClientsModel) => {
    clientsRef.id_cliente.current &&
      (clientsRef.id_cliente.current.value = String(client.id_cliente) ?? null);
    clientsRef.tipo_documento.current &&
      (clientsRef.tipo_documento.current.value = String(client.tipo_documento) ?? null);
    clientsRef.documento.current &&
      (clientsRef.documento.current.value = String(client.documento) ?? null);
    clientsRef.nombre.current && (clientsRef.nombre.current.value = String(client.nombre) ?? null);
    clientsRef.apellido.current &&
      (clientsRef.apellido.current.value = String(client.apellido) ?? null);
    clientsRef.telefono.current &&
      (clientsRef.telefono.current.value = String(client.telefono) ?? null);
    clientsRef.correo.current && (clientsRef.correo.current.value = String(client.correo) ?? null);
    clientsRef.clave.current && (clientsRef.clave.current.value = String(client.clave) ?? null);
    clientsRef.avatar.current && (clientsRef.avatar.current.value = String(client.avatar) ?? null);
    clientsRef.saldo.current && (clientsRef.saldo.current.value = String(client.saldo) ?? null);
    clientsRef.estado.current && (clientsRef.estado.current.value = String(client.estado) ?? null);
  };

  // Metodo para vaciar las referencias de providerRef con los datos del proveedor
  const emptyTheRefs = () => {
    clientsRef.id_cliente.current && (clientsRef.id_cliente.current.value = '');
    clientsRef.tipo_documento.current && (clientsRef.tipo_documento.current.value = '');
    clientsRef.documento.current && (clientsRef.documento.current.value = '');
    clientsRef.nombre.current && (clientsRef.nombre.current.value = '');
    clientsRef.apellido.current && (clientsRef.apellido.current.value = '');
    clientsRef.telefono.current && (clientsRef.telefono.current.value = '');
    clientsRef.correo.current && (clientsRef.correo.current.value = '');
    clientsRef.clave.current && (clientsRef.clave.current.value = '');
    clientsRef.avatar.current && (clientsRef.avatar.current.value = '');
    clientsRef.saldo.current && (clientsRef.saldo.current.value = '');
    clientsRef.estado.current && (clientsRef.estado.current.value = '');
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <section className="row-start-1 col-span-2 flex items-center space-x-2">
        <h2 className="text-gradient">Clientes</h2>
        <FloatingCounter />
      </section>

      {/* Seccion para la barra de busqueda */}
      <section className="row-start-2 col-span-1 self-center">
        <SearchBar
          placeholder="🔎 Buscar..."
          type="text"
          ref={searchInputRef}
          action={handleSearchInTable}
        />
      </section>

      {/* Seccion para el boton de agregar */}
      <section className="row-start-2 col-span-1 self-center justify-self-end">
        <AddButton
          text="Agregar"
          icon="gravity-ui:circle-plus"
          action={() => setShowAddModal(true)}
        />
      </section>

      {/* Seccion para el contenido dinamico del modulo */}
      <section className="row-start-3 col-span-2 flex flex-col bg-[var(--negro-500)] rounded">
        {/* Seccion para la tabla */}
        <article className="flex-grow overflow-x-auto">
          <ClientsTable
            clientsData={clientsData}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            pagination={pagination}
            setPagination={setPagination}
            handleShowModal={handleShowModal}
          />
        </article>

        {/* Seccion para la paginacion */}
        <article className="flex justify-center items-center flex-1 border-b border-gradient min-h-[70px] max-h-[80px]">
          <Pagination
            pagination={pagination}
            setPagination={setPagination}
            totalPages={Math.ceil(clientsData.length / pagination.pageSize)}
          />
          <span>
            <select ref={pagesNumberRef} onChange={handleChangePage}>
              <option defaultValue={6}>6</option>
              <option value="5">5</option>
              <option value="10">10</option>
            </select>
          </span>
        </article>
      </section>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      <AddClientForm
        clientsRef={clientsRef}
        showAddModal={showAddModal}
        action={handleAddClient}
        actionOnClose={() => setShowAddModal(false)}
      />

      <DetailsClientForm
        clientsRef={clientsRef}
        showDetailsModal={showDetailsModal}
        actionOnClose={handleCloseModal}
      />

      <ModifyClientForm
        clientsRef={clientsRef}
        showModifyModal={showModifyModal}
        action={handleModifyClient}
        actionOnClose={handleCloseModal}
      />
    </>
  );
};

export default ClientsPage;

const clientsData: IClientsModel[] = [
  {
    id_cliente: 101,
    tipo_documento: 'CC',
    documento: '1001234567',
    nombre: 'Carlos',
    apellido: 'Ramírez',
    telefono: '3001234567',
    correo: 'carlos.ramirez@example.com',
    clave: 'clave123',
    avatar: 'avatar1.png',
    saldo: 500.75,
    estado: true,
  },
  {
    id_cliente: 102,
    tipo_documento: 'TI',
    documento: '1023456789',
    nombre: 'Laura',
    apellido: 'González',
    telefono: '3012345678',
    correo: 'laura.gonzalez@example.com',
    clave: 'laura321',
    avatar: 'avatar2.png',
    saldo: 120.0,
    estado: true,
  },
  {
    id_cliente: 103,
    tipo_documento: 'CC',
    documento: '1034567890',
    nombre: 'Miguel',
    apellido: 'Pérez',
    telefono: '3023456789',
    correo: 'miguel.perez@example.com',
    clave: 'miguel456',
    avatar: 'avatar3.png',
    saldo: 0.0,
    estado: false,
  },
  {
    id_cliente: 104,
    tipo_documento: 'CE',
    documento: '1045678901',
    nombre: 'Ana',
    apellido: 'Martínez',
    telefono: '3034567890',
    correo: 'ana.martinez@example.com',
    clave: 'ana789',
    avatar: 'avatar4.png',
    saldo: 75.99,
    estado: true,
  },
  {
    id_cliente: 105,
    tipo_documento: 'CC',
    documento: '1056789012',
    nombre: 'Jorge',
    apellido: 'Lopez',
    telefono: '3045678901',
    correo: 'jorge.lopez@example.com',
    clave: 'jorge654',
    avatar: 'avatar5.png',
    saldo: 320.5,
    estado: false,
  },
  {
    id_cliente: 106,
    tipo_documento: 'TI',
    documento: '1067890123',
    nombre: 'Sara',
    apellido: 'Ruiz',
    telefono: '3056789012',
    correo: 'sara.ruiz@example.com',
    clave: 'sara963',
    avatar: 'avatar6.png',
    saldo: 89.9,
    estado: true,
  },
  {
    id_cliente: 107,
    tipo_documento: 'CC',
    documento: '1078901234',
    nombre: 'Diego',
    apellido: 'Morales',
    telefono: '3067890123',
    correo: 'diego.morales@example.com',
    clave: 'diego741',
    avatar: 'avatar7.png',
    saldo: 430.0,
    estado: true,
  },
  {
    id_cliente: 108,
    tipo_documento: 'CE',
    documento: '1089012345',
    nombre: 'Isabel',
    apellido: 'Vargas',
    telefono: '3078901234',
    correo: 'isabel.vargas@example.com',
    clave: 'isabel852',
    avatar: 'avatar8.png',
    saldo: 150.25,
    estado: false,
  },
  {
    id_cliente: 109,
    tipo_documento: 'CC',
    documento: '1090123456',
    nombre: 'Andrés',
    apellido: 'Castro',
    telefono: '3089012345',
    correo: 'andres.castro@example.com',
    clave: 'andres159',
    avatar: 'avatar9.png',
    saldo: 275.15,
    estado: true,
  },
  {
    id_cliente: 110,
    tipo_documento: 'TI',
    documento: '1101234567',
    nombre: 'Paula',
    apellido: 'Mejía',
    telefono: '3090123456',
    correo: 'paula.mejia@example.com',
    clave: 'paula357',
    avatar: 'avatar10.png',
    saldo: 610.0,
    estado: true,
  },
];

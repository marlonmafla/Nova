// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Shared
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
// Roles
import { IRolesModel } from '@/features/admin/roles/interfaces/IRolesModel';
import { IRolesRef } from '@/features/admin/roles/interfaces/refs/IRolesRef';
import RolesTable from '@/features/admin/roles/components/tables/RolesTable';
import AddRolForm from '@/features/admin/roles/components/forms/AddRolForm';
import DetailsRolForm from '@/features/admin/roles/components/forms/DetailsRolForm';
import ModifyRolForm from '@/features/admin/roles/components/forms/ModifyRolForm';
import { formatDate } from '@/shared/hooks/formatDate';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
import { addAlert } from '@/shared/sweet/AddAlert';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';


const RolesPage = () => {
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

  // Estado para guardar el rol que se mostrara en el formulario
  const [rol, setRol] = useState<IRolesModel | null>(null);

  // Contador de registros de la tabla
  // const [floatingCounter, setFloatingCounter] = useState(0);

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // Referencia para la cantidad de registros a mostrar en la tabla
  const pagesNumberRef: RefObject<HTMLSelectElement | null> = useRef(null);

  // Referencias para los campos de los proveedores en el formulario
  const rolesRef: IRolesRef = {
    id_rol: useRef<HTMLInputElement | null>(null),
    nombre: useRef<HTMLInputElement | null>(null),
    descripcion: useRef<HTMLInputElement | null>(null),
    createat: useRef<HTMLInputElement | null>(null),
    updateat: useRef<HTMLInputElement | null>(null),
    estado: useRef<HTMLInputElement | null>(null),
  };

  // ========== USEEFFECT ========== //
  // Efecto para llenar los campos del formulario al agregarse un proveedor
  useEffect(() => {
    rol && fillOutTheRefs(rol);
  }, [rol]);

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

  const handleValidateData = () => {
    if (!requiredValidate(rolesRef.nombre.current?.value.trim())) {
      return errorAlert('Error al agregar', 'El nombre del rol es obligatorio', () => '');
    }
    addAlert('Agregado!', 'Se ha agregado correctamente el rol!', () => console.log("Agregado rol"));

    return true;
  };

  // Metodo para controlador los datos del formulario de agregar
  const handleAddRol = () => {
    if (handleValidateData()) {
      addAlert('Agregado!', 'Se ha agregado correctamente el rol!', () => console.log("Agregado rol"));
      setTimeout(handleCloseModal, 300);
    }
  };


  // Metodo para controlador los datos del formulario de agregar
  const handleDeleteRol = (id: number) => {
    console.log("Se está eliminando el rol: ", id);
  };

  // Metodo para controlador los datos del formulario de modificar
  const handleModifyRol = () => {
    if (handleValidateData()) {
    addAlert('Modificado!', 'Se ha modificado correctamente el rol!', () => console.log("Modificado rol"));
    setTimeout(handleCloseModal, 300);
    }
  };

  // Metodo para obtener el formulario por arbir y enviar el proveedor al formulario
  const handleShowModal = (id: number, type: string) => {
    const rol = getRolById(id);
    setRol(rol);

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
        deleteAlert('¡Eliminar!', 'Se ha eliminado el rol!', 'Esta acción no se podrá revertir.', 'Eliminar rol', 'Eliminado', () => handleDeleteRol(id))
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
    setRol(null);
  };

  // ========== Metodos ========== //
  // Metodo para obtener un rol por su id
  const getRolById = (id: number) => rolesData.find(element => element.id_rol === id) || null;

  // Metodo para llenar las referencias de rolRef con los datos del rol
  const fillOutTheRefs = (rol: IRolesModel) => {
    rolesRef.id_rol.current &&
      (rolesRef.id_rol.current.value = String(rol.id_rol) ?? null);
    rolesRef.nombre.current && (rolesRef.nombre.current.value = rol.nombre ?? null);
    rolesRef.descripcion.current && (rolesRef.descripcion.current.value = rol.descripcion ?? null);
    rolesRef.createat.current && (rolesRef.createat.current.value = String(formatDate(rol.createat)) ?? null);
    rolesRef.updateat.current && (rolesRef.updateat.current.value = String(formatDate(rol.updateat)) ?? null);
    rolesRef.estado.current && (rolesRef.estado.current.value = String(rol.estado) ?? null);
  };

  // Metodo para vaciar las referencias de rolRef con los datos del rol
  const emptyTheRefs = () => {
    rolesRef.id_rol.current && (rolesRef.id_rol.current.value = '');
    rolesRef.nombre.current && (rolesRef.nombre.current.value = '');
    rolesRef.descripcion.current && (rolesRef.descripcion.current.value = '');
    rolesRef.createat.current && (rolesRef.createat.current.value = '');
    rolesRef.updateat.current && (rolesRef.updateat.current.value = '');
    rolesRef.estado.current && (rolesRef.estado.current.value = '');
  };

  return (
    <>
      {/* Seccion para el titulo */}
      <section className="row-start-1 col-span-2 flex items-center space-x-2">
        <h2 className="text-gradient">Roles</h2>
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
          <RolesTable
            rolesData={rolesData}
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
            totalPages={Math.ceil(rolesData.length / pagination.pageSize)}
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
      <AddRolForm
        rolesRef={rolesRef}
        showAddModal={showAddModal}
        action={handleAddRol}
        actionOnClose={() => setShowAddModal(false)}
      />

      <DetailsRolForm
        rolesRef={rolesRef}
        showDetailsModal={showDetailsModal}
        actionOnClose={handleCloseModal}
      />

      <ModifyRolForm
        rolesRef={rolesRef}
        showModifyModal={showModifyModal}
        action={handleModifyRol}
        actionOnClose={handleCloseModal}
      />
    </>
  );
};

export default RolesPage;

const rolesData: IRolesModel[] = [
  { id_rol: 1, nombre: 'Administrador', descripcion: 'Rol con acceso total', estado: true, createat: new Date('2024-01-01'), updateat: new Date('2024-06-01') },
  { id_rol: 2, nombre: 'Vendedor', descripcion: 'Gestiona ventas', estado: false, createat: new Date('2024-01-05'), updateat: new Date('2024-06-01') },
  { id_rol: 3, nombre: 'Cliente', descripcion: 'Gestiona productos', estado: false, createat: new Date('2024-01-10'), updateat: new Date('2024-06-01') },
];

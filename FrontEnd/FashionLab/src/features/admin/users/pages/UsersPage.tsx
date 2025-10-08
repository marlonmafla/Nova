// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Providers
import { useEmptyTheUsersRef } from '@/features/admin/users/hooks/useEmptyTheUsersRef';
import UsersTable from '@/features/admin/users/components/tables/UsersTable';
import AddUserForm from '@/features/admin/users/components/forms/AddUserForm';
import DetailsUserForm from '@/features/admin/users/components/forms/DetailsUserForm';
import ModifyUserForm from '@/features/admin/users/components/forms/ModifyUserForm';
import { usersStore } from '@/features/admin/users/context/usersStore';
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
import { addAlert } from '@/shared/sweet/AddAlert';
import LoadingSpinner from '@/shared/components/loading/LoadingSpinner';


const UsersPage = () => {
  // ========== USESTATE ========== //
  // Estado para el filtrado (Busqueda) en la tabla
  const [globalFilter, setGlobalFilter] = useState('');

  // Estado para manejar el Id del usuario
  const [userId, setUserId] = useState<number | null>(null);

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);

  // ========== HOOKS ========== //
  // Referencia para la busqueda de la tabla
  const emptyTheUsersRef = useEmptyTheUsersRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const usersList = usersStore(state => state.usersList);
  const isLoadingUsers = usersStore(state => state.isLoadingUsers);
  // const errorMessageUsers = usersStore(state => state.errorMessageUsers);

  // Metodos
  const getUsers = usersStore(state => state.getUsers);
  const deleteUser = usersStore(state => state.deleteUser);
  const changeStateUser = usersStore(state => state.changeStateUser);
  const clearUser = usersStore(state => state.clearUser);

  // ========== USEEFFECT ========== //
  // Efecto para cargar por primera vez los usuarios
  useEffect(() => {
    getUsers();
  }, [getUsers]);

  // ========== HANDLERS ========== //
  // Metodo para escuchar el input de busqueda y pararlo a la tabla para hacer la busqueda
  const handleSearchInTable = () => {
    setTimeout(() => {
      searchInputRef.current && setGlobalFilter(searchInputRef.current.value);
    }, 300);
  };

  // Metodo para eliminar un usuario
  const handleDeleteUser = (user_id: number) => {
    deleteAlert(
      '¿Eliminar usuario?',
      'Se ha eliminado el usuario correctamente',
      '¿Estas seguro que deseas eliminar este usuario?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteUser(Number(user_id))
    );
  };

  // Metodo para cambiar el estado del usuario
  const handleChangeStateUser = (id: number, data: boolean) => {
    changeStateUser(id, !data);
  };

  // Metodo para obtener el formulario por arbir y enviar el usuario al formulario
  const handleShowModal = (id: number, type: string, data: any) => {
    setUserId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateUser(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        handleDeleteUser(id);
        break;
      case 'password':
        addAlert('¡Correo enviado con éxito!', 'Se ha enviado el correo para el cambio de contraseña.', () => console.log('Hola'))
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Agregar, Detalles, modificar y eliminar)
  const handleCloseModal = async () => {
    setShowAddModal(false);
    setShowDetailsModal(false);
    setShowModifyModal(false);
    emptyTheUsersRef();
    clearUser();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Usuarios</h2>
        <FloatingCounter counter={usersList.length} />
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
          {isLoadingUsers ? (
            <LoadingSpinner />
          ) : (
            usersList.length > 0 && (
              <UsersTable
                data={usersList}
                globalFilter={globalFilter}
                setGlobalFilter={setGlobalFilter}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={usersList.length} />
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      {showAddModal && (
        <AddUserForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
      )}

      {userId && showDetailsModal && (
        <DetailsUserForm
          userId={userId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {userId && showModifyModal && (
        <ModifyUserForm
          userId={userId}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default UsersPage;

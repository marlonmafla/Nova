// Users
import { IAddUserForm } from '@/features/admin/users/interfaces/forms/IAddUserForm';
import { useUsersRef } from '@/features/admin/users/hooks/useUsersRef';
import { getValuesFromUsersRef } from '@/features/admin/users/utils/getValuesFromUsersRef';
import { validateUsersData } from '@/features/admin/users/utils/validateUsersData';
import { usersStore } from '@/features/admin/users/context/usersStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import { addAlert } from '@/shared/sweet/AddAlert';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const AddUserForm: React.FC<IAddUserForm> = ({ showAddModal, actionOnClose }) => {
  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los usuarios
  const usersRef = useUsersRef();

  // ========== CONTEXT ========== //
  // Atributos
  const errorMessageUsers = usersStore(state => state.errorMessageUsers);
  // Metodos
  const addUser = usersStore(state => state.addUser);

  // ========== HANDLERS ========== //
  // Metodo para agregar el usuario
  const handleAddUser = async () => {
    if (!validateUsersData(usersRef)) return;

    const userDTO = getValuesFromUsersRef(usersRef);
    await addUser(userDTO);

    errorMessageUsers &&
      errorAlert('Error agregando el usuario', errorMessageUsers, () => '');

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado el usuario correctamente',
      actionOnClose
    );
  };

  return (
    <BaseForm
      title="Agregar usuario"
      showModal={showAddModal}
      icon="gravity-ui:circle-check"
      btnText="Agregar"
      action={handleAddUser}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="Username" required={true} />
        <SearchBar
          placeholder="Nombre de usuario"
          type="text"
          ref={usersRef.username}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Correo" required={true} />
        <SearchBar
          placeholder="EJ: usuario@ejemplo.com"
          type="email"
          ref={usersRef.correo}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Contraseña" required={true} />
        <SearchBar
          placeholder="Contraseña"
          type="password"
          ref={usersRef.clave}
          required={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Rol" required={true} />
        <SearchBar
          placeholder="EJ: 1: Administrador - 2: Vendedor"
          type="number"
          ref={usersRef.rol}
          required={true}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default AddUserForm;

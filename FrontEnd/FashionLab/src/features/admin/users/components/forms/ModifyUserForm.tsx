// React
import { useEffect } from 'react';
// Providers
import { IModifyUserForm } from '@/features/admin/users/interfaces/forms/IModifyUserForm';
import { usersStore } from '@/features/admin/users/context/usersStore';
import { useUsersRef } from '@/features/admin/users/hooks/useUsersRef';
import { fillOutTheUsersRef } from '@/features/admin/users/utils/fillOutTheUsersRef';
import { validateUsersData } from '@/features/admin/users/utils/validateUsersData';
import { getValuesFromUsersRef } from '@/features/admin/users/utils/getValuesFromUsersRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ModifyUserForm: React.FC<IModifyUserForm> = ({
  userId,
  showModifyModal,
  actionOnClose,
}) => {
  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los usuarios
  const usersRef = useUsersRef();

  // ========== CONTEXT ========== //
  // Atributos
  const user = usersStore(state => state.user);
  const errorMessageUsers = usersStore(state => state.errorMessageUsers);
  // Metodos
  const getUserById = usersStore(state => state.getUserById);
  const modifyUser = usersStore(state => state.modifyUser);

  // ========== USEEFFECT ========== //
  // Efecto para obtener el usuario
  useEffect(() => {
    if (showModifyModal) {
      getUserById(userId);
    }
  }, [showModifyModal]);

  // Efecto para llenar los campos del formulario al agregarse un usuario
  useEffect(() => {
    if (user) {
      fillOutTheUsersRef(user, usersRef);
    }
  }, [user]);

  // ========== HANDLERS ========== //
  // Metodo para modificar el usuario
  const handleModifyUser = async () => {
    if (!validateUsersData(usersRef)) return;

    const userDTO = getValuesFromUsersRef(usersRef);
    await modifyUser(userId, userDTO);

    errorMessageUsers &&
      errorAlert('Error modificando el usuario', errorMessageUsers, () => '');

    addAlert(
      '¡Modificado correctamente!',
      'Se ha modificado el usuario correctamente',
      actionOnClose
    );
  };

  // Renderizado del formulario de usuarios
  return (
    <BaseForm
      title="Modificar usuario"
      showModal={showModifyModal}
      icon="gravity-ui:circle-check"
      btnText="Modificar"
      action={handleModifyUser}
      actionOnClose={actionOnClose}
    >
      <SearchBar ref={usersRef.id_usuario} type="text" hidden={true} />
      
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

export default ModifyUserForm;

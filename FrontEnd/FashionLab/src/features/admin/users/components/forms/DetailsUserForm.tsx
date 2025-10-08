// React
import { useEffect } from 'react';
// Users
import { IDetailsUserForm } from '@/features/admin/users/interfaces/forms/IDetailsUserForm';
import { usersStore } from '@/features/admin/users/context/usersStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';

const DetailsUserForm: React.FC<IDetailsUserForm> = ({
  userId,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== CONTEXT ========== //
  // Atributos
  const user = usersStore(state => state.user);
  // Metodos
  const getUserById = usersStore(state => state.getUserById);

  // ========== USEEFFECT ========== //
  // Efecto para obtener el usuario por ID
  useEffect(() => {
    if (showDetailsModal) {
      getUserById(userId);
    }
  }, [showDetailsModal, userId, getUserById]);

  // Renderizado del formulario de usuarios
  return (
    <BaseForm
      title={user?.username || 'Detalles usuario'}
      showModal={showDetailsModal}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="Username" />
        <SearchBar
          placeholder="Username"
          type="text"
          value={user?.username}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Correo" />
        <SearchBar
          placeholder="Correo"
          type="email"
          value={user?.correo}
          disabled={true}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Rol" />
        <SearchBar
          placeholder="Rol"
          type="text"
          value={user?.rol}
          disabled={true}
        />
      </InputContainer>
    </BaseForm>
  );
};

export default DetailsUserForm;

// React
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
// Store
import { authStore } from '@/features/admin/auth/context/authStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import ForgotPassword from '../components/forms/ForgotPassword';
// Validaciones
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const correoRef = useRef<HTMLInputElement | null>(null);
  const { requestReset, errorMessageAuth, isLoadingAuth } = authStore();

  const handleRecover = async () => {
    const correo = correoRef.current?.value.trim() || '';

    // Validaciones
    if (!requiredValidate(correo)) {
      return errorAlert('Error', 'El correo es obligatorio', () => '');
    }
    if (!emailValidate(correo)) {
      return errorAlert('Error', 'Correo no válido', () => '');
    }

    // Guardar correo para verificar código luego
    sessionStorage.setItem('nova_reset_email', correo);
    // Se llama al store
    await requestReset(correo);

    if (errorMessageAuth) {
      return errorAlert('Error', errorMessageAuth, () => '');
    }

    addAlert(
      '¡Correo enviado con éxito!',
      'Se ha enviado el correo para el cambio de contraseña.',
      () => navigate('/verifycode')
    );
  };

  return (
    <ForgotPassword title="Recuperar Contraseña" onClick={handleRecover}>
      <InputContainer>
        <GeneralLabel text="Correo electrónico" required={true} />
        <SearchBar
          placeholder="correo@ejemplo.com"
          type="email"
          required={true}
          ref={correoRef}
          disabled={isLoadingAuth}
        />
      </InputContainer>
    </ForgotPassword>
  );
};

export default ForgotPasswordPage;

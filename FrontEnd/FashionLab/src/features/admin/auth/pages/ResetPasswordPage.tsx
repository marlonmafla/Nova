import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import ResetPassword from '../components/forms/ResetPassword';
import { authStore } from '../context/authStore';
// Validaciones
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { passwordValidate } from '@/shared/hooks/validators/passwordValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ResetPasswordPage = () => {
  const navigate = useNavigate();

  const claveRef = useRef<HTMLInputElement | null>(null);
  const repetirClaveRef = useRef<HTMLInputElement | null>(null);

  const { changePassword } = authStore();

  const handleRecover = async () => {
    const clave = claveRef.current?.value.trim() || '';
    const repetirClave = repetirClaveRef.current?.value.trim() || '';

    if (!requiredValidate(clave)) {
      return errorAlert('Error', 'La contraseña es obligatoria', () => '');
    }

    if (!lengthValidate(clave, 8, 20)) {
      return errorAlert('Error', 'La contraseña debe tener entre 8 y 20 caracteres', () => '');
    }

    if (!requiredValidate(repetirClave)) {
      return errorAlert('Error', 'Debe repetir la contraseña', () => '');
    }

    if (!passwordValidate(clave, repetirClave)) {
      return errorAlert('Error', 'Las contraseñas no coinciden', () => '');
    }

    const token = sessionStorage.getItem('nova_reset_token') || '';
    if (!token) {
      return errorAlert('Error', 'Token de recuperación inválido. Verifique el código nuevamente.', () => '');
    }
    try {
      await changePassword(token, clave);
      // Limpiar datos temporales
      sessionStorage.removeItem('nova_reset_email');
      sessionStorage.removeItem('nova_reset_token');
      sessionStorage.removeItem('nova_reset_code');
      addAlert(
        '¡Contraseña restablecida!',
        'Se ha cambiado su contraseña, ya puede ingresar.',
        () => navigate('/login')
      );
    } catch (e) {
      errorAlert('Error', 'No se pudo cambiar la contraseña.', () => '');
    }
  };

  return (
    <ResetPassword title="Restablecer Contraseña" onClick={handleRecover}>
      <InputContainer>
        <GeneralLabel text="Contraseña" required={true} />
        <SearchBar
          placeholder="Ingresa tu contraseña"
          type="password"
          required={true}
          ref={claveRef}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Repetir Contraseña" required={true} />
        <SearchBar
          placeholder="Ingresa nuevamente la contraseña"
          type="password"
          required={true}
          ref={repetirClaveRef}
        />
      </InputContainer>
    </ResetPassword>
  );
};

export default ResetPasswordPage;

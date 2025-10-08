// React
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

import SearchBar from '@/shared/components/inputs/SearchBar';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import Access from '../components/forms/Login';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const LoginPage = () => {
  const navigate = useNavigate();
  const correoRef = useRef<HTMLInputElement | null>(null);
  const claveRef = useRef<HTMLInputElement | null>(null);

  const handleLogin = async () => {
    const correo = correoRef.current?.value.trim() || '';
    const clave = claveRef.current?.value.trim() || '';

    if (!requiredValidate(correo)) {
      return errorAlert('Error', 'El correo es obligatorio', () => '');
    }

    if (!emailValidate(correo)) {
      return errorAlert('Error', 'El correo no es válido', () => '');
    }

    if (!requiredValidate(clave)) {
      return errorAlert('Error', 'La contraseña es obligatoria', () => '');
    }

    try {
      // Llamada al backend para login tradicional
      const response = await fetch('/api/v1/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          correo: correo,
          clave: clave
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Compatibilidad: aceptar 'token' o 'access_token'
        const token = (data.token ?? data.access_token) as string;
        localStorage.setItem('authToken', token);
        localStorage.setItem('nova_user', JSON.stringify({ correo, username: data.username, loggedAt: Date.now() }));
        toast.success('¡Bienvenido a Nova! 🎉', {
          duration: 3000,
          style: {
            background: '#10b981',
            color: 'white',
          }
        });
        // Redirigir a la Landing
        navigate('/');
      } else {
        const errorData = await response.json();
        errorAlert('Error', errorData.detail || 'Credenciales incorrectas', () => '');
      }
    } catch (error) {
      console.error('Error en login:', error);
      errorAlert('Error', 'Error de conexión con el servidor', () => '');
    }
  };

  // Acceso rápido eliminado: la autenticación se realiza solo con correo/clave

  return (
    <Access
      title="Iniciar Sesión"
      icon="gravity-ui:user"
      btnText="Ingresar"
      action={handleLogin}
    >
      <InputContainer>
        <GeneralLabel text="Correo electrónico" required={true} />
        <SearchBar
          placeholder="correo@ejemplo.com"
          type="email"
          required={true}
          ref={correoRef}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Contraseña" required={true} />
        <SearchBar
          placeholder="Ingresa tu contraseña"
          type="password"
          required={true}
          ref={claveRef}
        />
      </InputContainer>
    </Access>
  );
};

export default LoginPage;

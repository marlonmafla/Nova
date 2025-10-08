import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import Register from '@/features/admin/auth/components/forms/Register';
// Validaciones
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { emailValidate } from '@/shared/hooks/validators/emailValidate';
import { passwordValidate } from '@/shared/hooks/validators/passwordValidate';
import { lengthValidate } from '@/shared/hooks/validators/lengthValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const RegisterPage = () => {
  const navigate = useNavigate();

  const nombreRef = useRef<HTMLInputElement | null>(null);
  const tipoDocRef = useRef<HTMLSelectElement | null>(null);
  const documentoRef = useRef<HTMLInputElement | null>(null);
  const correoRef = useRef<HTMLInputElement | null>(null);
  const claveRef = useRef<HTMLInputElement | null>(null);
  const repetirClaveRef = useRef<HTMLInputElement | null>(null);

  const handleRegister = async () => {
    const nombre = nombreRef.current?.value.trim() || '';
    const tipoDoc = tipoDocRef.current?.value || '';
    const documento = documentoRef.current?.value.trim() || '';
    const correo = correoRef.current?.value.trim() || '';
    const clave = claveRef.current?.value.trim() || '';
    const repetirClave = repetirClaveRef.current?.value.trim() || '';

    if (!requiredValidate(nombre)) {
      return errorAlert('Error', 'El nombre es obligatorio', () => '');
    }

    if (!requiredValidate(tipoDoc)) {
      return errorAlert('Error', 'Seleccione un tipo de documento', () => '');
    }

    if (!requiredValidate(documento)) {
      return errorAlert('Error', 'El número de documento es obligatorio', () => '');
    }

    if (!requiredValidate(correo)) {
      return errorAlert('Error', 'El correo es obligatorio', () => '');
    }

    if (!emailValidate(correo)) {
      return errorAlert('Error', 'Correo no válido', () => '');
    }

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

    try {
      const response = await fetch('http://127.0.0.1:5000/api/v1/users/AddUser', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: nombre,
          correo: correo,
          clave: clave,
          estado: true,
          id_rol: 0 // sin rol (será None en backend)
        })
      });

      if (response.ok) {
        addAlert(
          '¡Cuenta creada!',
          'Te enviamos un correo de bienvenida. Ahora puedes iniciar sesión.',
          () => navigate('/login')
        );
      } else {
        const err = await response.json().catch(() => ({}));
        return errorAlert('Error', err.message || 'No se pudo crear la cuenta', () => '');
      }
    } catch (e) {
      return errorAlert('Error', 'Error de conexión con el servidor', () => '');
    }
  };

  return (
    <Register
      title="Registrarse"
      icon="gravity-ui:user"
      btnText="Registrarse"
      action={handleRegister}
    >
      <InputContainer>
        <GeneralLabel text="Nombre de usuario" required />
        <SearchBar
          placeholder="Ingresa Nombre de Usuario"
          type="text"
          required
          ref={nombreRef}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Tipo de documento" required />
        <SelectInput
          id="Select_tipo_documento"
          ref={tipoDocRef}
          options={[
            { id: 'NIT', displayName: 'NIT' },
            { id: 'CC', displayName: 'CC' },
            { id: 'CE', displayName: 'CE' },
            { id: 'RC', displayName: 'RC' },
            { id: 'PAS', displayName: 'PAS' },
            { id: 'PRC', displayName: 'PRC' },
          ]}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Número Documento" required />
        <SearchBar
          placeholder="Ingresa el Número de Documento"
          type="number"
          required
          ref={documentoRef}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Correo electrónico" required />
        <SearchBar
          placeholder="Ingresa el Correo electrónico"
          type="email"
          required
          ref={correoRef}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Contraseña" required />
        <SearchBar
          placeholder="Ingresa tu contraseña"
          type="password"
          required
          ref={claveRef}
        />
      </InputContainer>

      <InputContainer>
        <GeneralLabel text="Repetir Contraseña" required />
        <SearchBar
          placeholder="Ingresa nuevamente la contraseña"
          type="password"
          required
          ref={repetirClaveRef}
        />
      </InputContainer>
    </Register>
  );
};

export default RegisterPage;

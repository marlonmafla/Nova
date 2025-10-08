import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// Shared
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import VerifyCode from '../components/forms/VerifyCode';
import { authStore } from '../context/authStore';
// Validaciones
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const VerifyCodePage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // No prefills in producción: el usuario debe escribir el código recibido por email
  useEffect(() => {
    // Limpia cualquier código de sesión previo para evitar mostrarlo
    sessionStorage.removeItem('nova_reset_code');
  }, []);

  const handleChange = (val: string, idx: number) => {
    if (!/^\d?$/.test(val)) return; 
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);
    if (val && idx < 5) inputsRef.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const { verifyCode } = authStore();

  const handleVerify = async () => {
    const code = otp.join('');
    if (!requiredValidate(code)) {
      return errorAlert('Error', 'Debe ingresar el código de verificación', () => '');
    }
    if (code.length !== 6) {
      return errorAlert('Error', 'El código debe tener 6 dígitos', () => '');
    }
    const correo = sessionStorage.getItem('nova_reset_email') || '';
    if (!correo) {
      return errorAlert('Error', 'Correo no encontrado. Vuelva a solicitar el código.', () => '');
    }
    try {
      await verifyCode(correo, code);
      addAlert(
        'Código verificado',
        'El código es correcto, ahora puede restablecer su contraseña.',
        () => navigate('/resetpassword')
      );
    } catch (e) {
      errorAlert('Error', 'No se pudo verificar el código', () => '');
    }
  };

  return (
    <VerifyCode title="Recuperar Contraseña" onClick={handleVerify}>
      <InputContainer>
        <GeneralLabel text="Código Verificación" required />
        <div className="flex gap-3">
          {otp.map((digit, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              ref={(el) => {inputsRef.current[i] = el;}}
              className="w-14 h-14 bg-transparent rounded-xl text-center text-2xl text-[var(--color-100)] border-transparent ring-2 ring-[var(--color-500)] focus:outline-none focus:ring-[var(--color-400)]"
            />
          ))}
        </div>
        {/* Sin hint: en producción el código llega por correo */}
      </InputContainer>
    </VerifyCode>
  );
};

export default VerifyCodePage;

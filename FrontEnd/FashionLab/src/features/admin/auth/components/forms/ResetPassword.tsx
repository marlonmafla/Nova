// Shared
import AddButton from '@/shared/components/buttons/AddButton';
import { IBaseForm } from '@/shared/interfaces/forms/IBaseForm';
//React
import { Link } from 'react-router-dom';

const ForgotPassword: React.FC<IBaseForm & { onClick?: () => void }> = ({
  title,
  children,
  onClick,
}) => {
  return (
    <>
      <section
        className="fixed inset-0 flex max-h-screen items-center justify-center"
        style={{
          backgroundImage: 'url(/fondo_login.png)',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center center',
        }}
      >
        <div className="fixed inset-0"></div>
        <div className="relative bg-[var(--negro-300)] flex flex-col justify-between gap-7 py-8 px-5 max-w-125 p-4 border-2 shadow-[var(--shadow-gold-soft)] border-gradient rounded-xl z-10">
          <section className="flex flex-col">
            <span className="self-center text-3xl font-bold pb-10 pt-4 text-[var(--color-100)]">
              {title}
            </span>

            <section className="flex flex-row flex-wrap gap-8 py-5 justify-center">
              {children}
            </section>
          </section>

          {/* Boton para enviar los datos */}
          <div className="flex gap-5 justify-center pb-2">
            <AddButton text="Restablecer" action={onClick} />
          </div>
            <div className="text-center mt-4">
          <span className="text-[var(--color-100)] mr-2">¡Inicia Sesión!</span>
          <Link to="/login" className="text-[var(--color-500)] hover:underline font-medium">
            Volver
          </Link>
        </div>
        </div>
      </section>
    </>
  );
};

export default ForgotPassword;

// Shared
import AddButton from '@/shared/components/buttons/AddButton';
import { IBaseForm } from '@/shared/interfaces/forms/IBaseForm';
// React
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGem } from 'react-icons/fa';

interface Props extends IBaseForm {
  action?: () => void;
}

const Access: React.FC<Props> = ({ title, children, action }) => {

  return (
    <>
      <section className="fixed inset-0 flex max-h-screen items-center justify-center overflow-hidden">
        {/* Fondo artístico con gradientes (sin imagen) */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'conic-gradient(from 220deg at 50% 50%, #0b0813 0%, #3b0a4d 30%, #f59e0b 60%, #0b0813 100%), radial-gradient(1200px circle at 20% 10%, rgba(245,158,11,0.25), transparent 60%), radial-gradient(1200px circle at 80% 90%, rgba(236,72,153,0.25), transparent 60%)',
            backgroundBlendMode: 'overlay, soft-light, soft-light',
            filter: 'saturate(1.1) contrast(1.05)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-fuchsia-700/45 to-amber-600/55 mix-blend-multiply" />
        {/* Glow decorativo */}
        <div className="absolute -top-24 -left-24 w-[30rem] h-[30rem] rounded-full bg-fuchsia-500/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] rounded-full bg-amber-400/30 blur-3xl" />

        {/* Card principal */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 w-[480px] max-w-full px-8 py-10 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/25 shadow-[0_10px_50px_-10px_rgba(236,72,153,0.35)]"
        >
          {/* Encabezado con branding */}
          <div className="flex flex-col items-center gap-3 pb-6">
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-amber-400 text-white shadow-lg">
              <FaGem className="text-2xl" />
            </div>
            <span className="text-3xl font-bold tracking-tight text-white">{title}</span>
            <p className="text-sm text-white/80">Nova • Fashion Lab</p>
          </div>

          {/* Contenido del formulario */}
          <section className="flex flex-col gap-5 py-4">
            {children}
          </section>

          {/* Botón principal */}
          <div className="flex gap-5 justify-center pt-2 pb-1">
            <AddButton text={'Ingresar'} action={action} variant="nova" />
          </div>

          {/* Acciones secundarias */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 text-center">
            <div>
              <span className="text-white/90 mr-2">¿No tienes cuenta?</span>
              <Link to="/register" className="text-amber-300 hover:underline font-medium">Regístrate aquí</Link>
            </div>
            <div className="hidden sm:block text-white/40">•</div>
            <div>
              <span className="text-white/90 mr-2">¿No puedes entrar?</span>
              <Link to="/forgotpassword" className="text-amber-300 hover:underline font-medium">Recuperar contraseña</Link>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Access;

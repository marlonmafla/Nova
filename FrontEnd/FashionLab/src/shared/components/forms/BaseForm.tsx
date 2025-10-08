// Shared
import AddButton from '@/shared/components/buttons/AddButton';
import { IBaseForm } from '@/shared/interfaces/forms/IBaseForm';
import BaseFormDynamicContent from '@/shared/components/bases/BaseFormDynamicContent';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';

const BaseForm: React.FC<IBaseForm> = ({
  title,
  showModal,
  icon,
  btnText,
  action,
  actionOnClose,
  children,
}) => {
  return (
    // Base para los formularios
    <>
      {showModal && ( // Validacion de que este abierto el modal
        <section className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-16">
          {/* Contenedor para mostrar el fondo difuminado */}
          <div onClick={actionOnClose} className="fixed inset-0"></div>
          {/* Modal Container */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-lg mx-auto transform transition-all duration-300 ease-out flex flex-col z-10 relative max-h-[80vh] overflow-hidden mt-8">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 relative">
              <Icon
                onClick={actionOnClose}
                className="absolute right-4 top-4 cursor-pointer hover:scale-110 transition-transform text-white/80 hover:text-white"
                icon="gravity-ui:xmark"
                width="24"
                height="24"
              />
              <div className="flex items-center space-x-3">
                {icon && (
                  <div className="text-white text-2xl">
                    <Icon icon={icon} width="28" height="28" />
                  </div>
                )}
                <h2 className="text-xl font-semibold text-white">{title}</h2>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <BaseFormDynamicContent>{children}</BaseFormDynamicContent>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4 bg-gray-50 dark:bg-gray-900/50">
              <div className="flex gap-3 justify-end">
                <button
                  onClick={actionOnClose}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium transition-colors"
                >
                  Cancelar
                </button>
                {action && <AddButton text={btnText || 'Enviar'} action={action} icon={icon} />}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default BaseForm;

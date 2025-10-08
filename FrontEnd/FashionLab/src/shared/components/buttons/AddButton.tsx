// Iconify
import { Icon } from '@iconify/react';
// Shared
import { IAddButton } from '@/shared/interfaces/buttons/IAddButton';

const AddButton: React.FC<IAddButton> = ({ text, icon, action, variant = 'green' }) => {
  const base = 'px-6 py-3 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg';
  const styles = {
    green: 'bg-green-600 hover:bg-green-700',
    neutral: 'bg-gray-700 hover:bg-gray-800',
    nova: 'bg-gradient-to-r from-fuchsia-600 to-amber-500 hover:from-fuchsia-700 hover:to-amber-600 ring-1 ring-white/20',
  } as const;
  const className = `${base} ${styles[variant]}`;
  return (
    // Botón principal con estilo moderno
    <button
      onClick={action}
      className={className}
    >
      {icon != undefined && (
        <Icon icon={icon} width="20" height="20" className="text-white" />
      )}
      {text}
    </button>
  );
};

export default AddButton;

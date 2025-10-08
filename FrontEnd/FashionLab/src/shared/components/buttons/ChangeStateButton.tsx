// Motion
import { motion } from 'framer-motion';
// Shared
import { IChangeStateButton } from '@/shared/interfaces/buttons/IChangeStateButton';

const ChangeStateButton: React.FC<IChangeStateButton> = ({ state, action }) => {
  return (
    <button
      className="w-[40px] h-[23px] rounded-[25px] cursor-pointer flex p-[3px]"
      style={{
        backgroundColor: state ? 'var(--verde-exito)' : 'var(--rojo-error)',
      }}
      onClick={() => action(!state)}
    >
      <motion.div
        className="w-[17px] h-[17px] bg-[var(--color-50)] rounded-full"
        animate={{
          x: state ? 17 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 30,
          duration: 0.4,
        }}
      />
    </button>
  );
};

export default ChangeStateButton;

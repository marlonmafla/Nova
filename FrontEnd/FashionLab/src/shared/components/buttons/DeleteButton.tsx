// Motion
import { motion } from 'framer-motion';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';

const DeleteButton: React.FC<{ action: () => void }> = ({ action }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'keyframes', duration: 0.2 }}
      className="cursor-pointer"
      onClick={action}
    >
      <Icon icon="gravity-ui:trash-bin" width="20" height="20" color="var(--rojo-error)" />
    </motion.div>
  );
};

export default DeleteButton;

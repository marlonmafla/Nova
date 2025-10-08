// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';
// Motion
import { motion } from 'framer-motion';

const ForbiddenButton: React.FC<{ action: () => void }> = ({ action }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'keyframes', duration: 0.2 }}
      className="cursor-pointer"
      onClick={action}
    >
      <Icon icon="guidance:forbidden-2" width="25" height="25" color="var(--rojo-error)" />
    </motion.div>
  );
};

export default ForbiddenButton;

// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';
// Motion
import { motion } from 'framer-motion';

const XMarkShapeButton: React.FC<{ action: () => void }> = ({ action }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'keyframes', duration: 0.2 }}
      className="cursor-pointer"
      onClick={action}
    >
      <Icon icon="gravity-ui:xmark-shape" width="25" height="25" color="var(--rojo-error)" />
    </motion.div>
  );
};

export default XMarkShapeButton;

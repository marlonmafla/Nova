// Motion
import { motion } from 'framer-motion';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';

const ModifyButton: React.FC<{ action: () => void }> = ({ action }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'keyframes', duration: 0.2 }}
      className="cursor-pointer"
      onClick={action}
    >
      <Icon
        icon="gravity-ui:pencil-to-square"
        width="20"
        height="20"
        color="var(--amarillo-advertencia)"
      />
    </motion.div>
  );
};

export default ModifyButton;

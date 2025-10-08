// Motion
import { motion } from 'framer-motion';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';

const PasswordButton: React.FC<{ action: () => void }> = ({ action }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'keyframes', duration: 0.2 }}
      className="cursor-pointer"
      onClick={action}
    >
      <Icon icon="carbon:password" width="20" height="20" color="var(--color-400)" />
    </motion.div>
  );
};

export default PasswordButton;


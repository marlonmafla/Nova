// Motion
import { motion } from 'framer-motion';
// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';

const PDFButton: React.FC<{ action: () => void }> = ({ action }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'keyframes', duration: 0.2 }}
      className="cursor-pointer"
      onClick={action}
    >
      <Icon
        icon="fluent:document-pdf-24-regular"
        width="25"
        height="25"
        color="var(--rojo-error)"
      />
    </motion.div>
  );
};

export default PDFButton;

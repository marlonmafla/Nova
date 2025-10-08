import React from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  backdrop?: boolean;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ 
  isVisible, 
  message = 'Procesando...', 
  backdrop = true 
}) => {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${
        backdrop ? 'bg-black/40 backdrop-blur-sm' : ''
      }`}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 p-8 mx-4"
      >
        <div className="flex flex-col items-center space-y-4">
          <LoadingSpinner size="lg" color="primary" text="" />
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
              {message}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Por favor espera un momento...
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingOverlay;

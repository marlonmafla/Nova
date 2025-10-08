import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaUserShield, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

interface AuthSuccessProps {
  user?: {
    name: string;
    email: string;
    role: string;
    token: string;
  };
  onContinue?: () => void;
}

const AuthSuccess: React.FC<AuthSuccessProps> = ({ user, onContinue }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect after 3 seconds
    const timer = setTimeout(() => {
      handleContinue();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    if (onContinue) {
      onContinue();
    } else {
      // Store user data in localStorage
      if (user) {
        localStorage.setItem('nova_user', JSON.stringify(user));
      localStorage.setItem('nova_token', user.token);
      }
      
      // Navigate to dashboard
      navigate('/admin/dashboard');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 flex items-center justify-center p-4"
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-md w-full text-center border border-white/20">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCheckCircle className="text-white text-4xl" />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-white mb-2">
            ¡Autenticación Exitosa!
          </h2>
          <p className="text-green-100">
            Datos biométricos verificados correctamente
          </p>
        </motion.div>

        {/* User Info */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20"
          >
            <div className="flex items-center justify-center mb-3">
              <FaUserShield className="text-green-400 text-xl mr-2" />
              <span className="text-white font-medium">Bienvenido</span>
            </div>
            <div className="text-green-100 space-y-1">
              <div className="font-medium">{user.name}</div>
              <div className="text-sm opacity-80">{user.email}</div>
              <div className="text-xs bg-green-500/20 px-2 py-1 rounded-full inline-block">
                {user.role}
              </div>
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          onClick={handleContinue}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 group"
        >
          <span>Continuar al Dashboard</span>
          <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Auto-redirect notice */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-green-200 text-sm mt-4"
        >
          Redirigiendo automáticamente en 3 segundos...
        </motion.p>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-green-400/30 rounded-full"
              initial={{ 
                x: Math.random() * 400,
                y: Math.random() * 600,
                scale: 0 
              }}
              animate={{ 
                y: -100,
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3,
                delay: i * 0.5,
                repeat: Infinity,
                repeatDelay: 2
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AuthSuccess;

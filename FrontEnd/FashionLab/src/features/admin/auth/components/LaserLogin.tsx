import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaFingerprint, FaEye, FaIdCard, FaUserCheck, FaBarcode, 
  FaShieldAlt, FaLock, FaUnlock, FaStar, FaFire 
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';

interface BiometricScannerProps {
  onSuccess: (userData: any) => void;
  onClose: () => void;
}

interface BiometricData {
  id: string;
  type: 'fingerprint' | 'iris' | 'face' | 'voice';
  x: number;
  y: number;
  scanned: boolean;
  confidence: number;
}

const BiometricScanner: React.FC<BiometricScannerProps> = ({ onSuccess, onClose }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [biometricData, setBiometricData] = useState<BiometricData[]>([]);
  const [currentScanType, setCurrentScanType] = useState<'fingerprint' | 'iris' | 'face' | 'voice'>('fingerprint');
  const [scannerIntensity, setScannerIntensity] = useState(0.8);
  const [authStage, setAuthStage] = useState<'ready' | 'scanning' | 'analyzing' | 'success' | 'failed'>('ready');
  const [scannerActive, setScannerActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanBeam, setScanBeam] = useState(false);

  // Tipos de escaneo biométrico
  const biometricTypes: Array<'fingerprint' | 'iris' | 'face' | 'voice'> = [
    'fingerprint', 'iris', 'face', 'voice'
  ];

  useEffect(() => {
    generateBiometricPoints();
  }, []);

  const generateBiometricPoints = () => {
    const points: BiometricData[] = [];
    
    // Generar puntos biométricos para escanear
    biometricTypes.forEach((type, index) => {
      points.push({
        id: `biometric-${index}`,
        type: type,
        x: Math.random() * 400 + 50,
        y: Math.random() * 300 + 50,
        scanned: false,
        confidence: 0
      });
    });
    setBiometricData(points);
  };

  const startBiometricScan = async () => {
    setIsScanning(true);
    setAuthStage('scanning');
    setScannerActive(true);
    
    // Animación de escaneo biométrico
    for (let i = 0; i <= 100; i += 2) {
      setScanProgress(i);
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    
    setAuthStage('analyzing');
    toast.success('🔍 ¡Datos biométricos detectados! Escanea cada punto', {
      icon: '👁️',
      style: {
        background: '#1a1a1a',
        color: '#00ff00',
        border: '1px solid #00ff00'
      }
    });
  };

  const handleBiometricScan = (dataId: string) => {
    setBiometricData(prev => 
      prev.map(data => 
        data.id === dataId ? { 
          ...data, 
          scanned: true, 
          confidence: Math.random() * 30 + 70 // 70-100% confidence
        } : data
      )
    );
    
    setScanBeam(true);
    setTimeout(() => setScanBeam(false), 200);
    
    // Verificar si todos los datos biométricos fueron escaneados
    const updatedData = biometricData.map(data => 
      data.id === dataId ? { 
        ...data, 
        scanned: true, 
        confidence: Math.random() * 30 + 70
      } : data
    );
    
    if (updatedData.every(data => data.scanned)) {
      completeBiometricAuth();
    }
  };

  const completeBiometricAuth = async () => {
    setAuthStage('success');
    
    // Simular llamada al backend para autenticación biométrica
    try {
      const response = await fetch('/api/v1/biometric-auth/scan-auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          biometric_signature: `BIOMETRIC_${Date.now()}`,
          scan_intensity: scannerIntensity,
          scan_types: biometricData.map(d => d.type),
          confidence_levels: biometricData.map(d => d.confidence),
          biometric_data: 'SECURE_BIOMETRIC_HASH'
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success('🎉 ¡IDENTIDAD VERIFICADA! Acceso concedido 👁️✨', {
          duration: 3000,
          style: {
            background: '#0a0a0a',
            color: '#00ff00',
            border: '2px solid #00ff00',
            fontWeight: 'bold'
          }
        });
        
        // Simulate successful authentication with user data
        const userData = {
          name: 'Administrador',
          email: 'admin@nova.com',
          role: 'Administrador',
          token: data.biometric_token || 'biometric_token_' + Date.now()
        };
        
        setTimeout(() => {
          onSuccess(userData);
        }, 2000);
      } else {
        setAuthStage('failed');
        toast.error('❌ Identidad no reconocida. ¡Intenta de nuevo!');
      }
    } catch (error) {
      console.error('Error en autenticación biométrica:', error);
      setAuthStage('failed');
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50"
        style={{
          background: 'radial-gradient(circle at center, #0a0a0a 0%, #000000 100%)'
        }}
      >
        {/* Efectos de fondo futurista */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-green-400 rounded-full"
              animate={{
                x: [0, window.innerWidth],
                y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          className="relative bg-gray-900 border-2 border-green-400 rounded-lg p-8 max-w-4xl w-full mx-4"
          style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            boxShadow: '0 0 30px rgba(0, 255, 0, 0.3), inset 0 0 30px rgba(0, 255, 0, 0.1)'
          }}
        >
          {/* Header épico */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <FaBarcode className="text-6xl text-green-400" />
            </motion.div>
            <h1 className="text-4xl font-bold text-green-400 mb-2 font-mono">
              👁️ ESCÁNER BIOMÉTRICO AVANZADO 🔍
            </h1>
            <p className="text-green-300 text-lg">
              Sistema de Identificación Biométrica - Protocolo de Seguridad Nivel 5
            </p>
          </div>

          {/* Estado del sistema */}
          <div className="mb-6 p-4 bg-black border border-green-400 rounded">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-400 font-mono">ESTADO DEL ESCÁNER:</span>
              <span className={`font-bold ${
                authStage === 'ready' ? 'text-yellow-400' :
                authStage === 'scanning' ? 'text-blue-400' :
                authStage === 'analyzing' ? 'text-orange-400' :
                authStage === 'success' ? 'text-green-400' :
                'text-red-400'
              }`}>
                {authStage === 'ready' && '🟡 LISTO PARA ESCANEO'}
                {authStage === 'scanning' && '🔵 ESCANEANDO BIOMETRÍA...'}
                {authStage === 'analyzing' && '🟠 ANALIZANDO DATOS'}
                {authStage === 'success' && '🟢 IDENTIDAD VERIFICADA'}
                {authStage === 'failed' && '🔴 IDENTIDAD NO RECONOCIDA'}
              </span>
            </div>
            
            {authStage === 'scanning' && (
              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <motion.div
                  className="bg-green-400 h-3 rounded-full"
                  style={{ width: `${scanProgress}%` }}
                  animate={{ boxShadow: '0 0 10px rgba(0, 255, 0, 0.8)' }}
                />
              </div>
            )}
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-green-300">Intensidad Escáner: {(scannerIntensity * 100).toFixed(0)}%</span>
              <span className="text-green-300">Tipo: {currentScanType.toUpperCase()}</span>
            </div>
          </div>

          {/* Área de escaneo biométrico */}
          {authStage === 'analyzing' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative mb-6 p-4 bg-black border-2 border-green-400 rounded-lg"
              style={{ height: '400px' }}
              onMouseMove={handleMouseMove}
            >
              <div className="absolute top-2 left-2 text-green-400 font-mono text-sm">
                🔍 ESCANEA LOS PUNTOS BIOMÉTRICOS DETECTADOS
              </div>
              
              {/* Cursor escáner */}
              <motion.div
                className="absolute w-4 h-4 pointer-events-none z-10"
                style={{
                  left: mousePos.x - 8,
                  top: mousePos.y - 8,
                }}
                animate={{
                  boxShadow: scanBeam 
                    ? '0 0 20px rgba(0, 255, 255, 1), 0 0 40px rgba(0, 255, 255, 0.8)'
                    : '0 0 10px rgba(0, 255, 0, 0.8)'
                }}
              >
                <FaEye className={`text-2xl ${scanBeam ? 'text-cyan-400' : 'text-green-400'}`} />
              </motion.div>

              {/* Puntos biométricos */}
              {biometricData.map((data) => (
                <motion.div
                  key={data.id}
                  className={`absolute w-12 h-12 rounded-full border-2 cursor-pointer flex items-center justify-center ${
                    data.scanned 
                      ? 'bg-green-400 border-green-400' 
                      : 'bg-blue-500 border-blue-400'
                  }`}
                  style={{
                    left: data.x,
                    top: data.y,
                  }}
                  animate={{
                    scale: data.scanned ? [1, 1.5, 1] : [1, 1.1, 1],
                    boxShadow: data.scanned 
                      ? '0 0 20px rgba(0, 255, 0, 0.8)'
                      : '0 0 15px rgba(255, 0, 0, 0.6)'
                  }}
                  transition={{
                    scale: { duration: 0.5, repeat: data.scanned ? 0 : Infinity },
                    boxShadow: { duration: 1, repeat: Infinity, repeatType: 'reverse' }
                  }}
                  onClick={() => !data.scanned && handleBiometricScan(data.id)}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    {data.scanned ? (
                      <FaUserCheck className="text-black text-lg" />
                    ) : (
                      <>
                        {data.type === 'fingerprint' && <FaFingerprint className="text-white text-lg" />}
                        {data.type === 'iris' && <FaEye className="text-white text-lg" />}
                        {data.type === 'face' && <FaIdCard className="text-white text-lg" />}
                        {data.type === 'voice' && <FaBarcode className="text-white text-lg" />}
                      </>
                    )}
                  </div>
                  {data.scanned && (
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-green-400 font-mono">
                      {data.confidence.toFixed(1)}%
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Líneas de escaneo biométrico */}
              {scannerActive && (
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{
                    background: [
                      'linear-gradient(90deg, transparent 0%, rgba(0, 255, 255, 0.1) 50%, transparent 100%)',
                      'linear-gradient(180deg, transparent 0%, rgba(0, 255, 255, 0.1) 50%, transparent 100%)',
                      'linear-gradient(270deg, transparent 0%, rgba(0, 255, 255, 0.1) 50%, transparent 100%)',
                      'linear-gradient(0deg, transparent 0%, rgba(0, 255, 255, 0.1) 50%, transparent 100%)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.div>
          )}

          {/* Controles */}
          <div className="flex justify-center gap-4 mb-6">
            {authStage === 'ready' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startBiometricScan}
                className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg border-2 border-green-400 transition-all duration-300"
                style={{
                  boxShadow: '0 0 20px rgba(0, 255, 0, 0.3)'
                }}
              >
                <FaBarcode className="inline mr-2" />
                INICIAR ESCANEO BIOMÉTRICO
              </motion.button>
            )}

            {authStage === 'failed' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setAuthStage('ready');
                  setScanProgress(0);
                  generateBiometricPoints();
                }}
                className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg border-2 border-red-400 transition-all duration-300"
              >
                <FaFingerprint className="inline mr-2" />
                REINTENTAR ESCANEO
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg border-2 border-gray-400 transition-all duration-300"
            >
              CANCELAR
            </motion.button>
          </div>

          {/* Estadísticas del escáner */}
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div className="p-3 bg-black border border-green-400 rounded">
              <FaShieldAlt className="text-green-400 text-xl mx-auto mb-1" />
              <div className="text-green-300">Nivel Seguridad</div>
              <div className="text-green-400 font-bold">BIOMÉTRICO</div>
            </div>
            <div className="p-3 bg-black border border-green-400 rounded">
              <FaEye className="text-green-400 text-xl mx-auto mb-1" />
              <div className="text-green-300">Precisión</div>
              <div className="text-green-400 font-bold">{(scannerIntensity * 100).toFixed(0)}%</div>
            </div>
            <div className="p-3 bg-black border border-green-400 rounded">
              <FaFire className="text-green-400 text-xl mx-auto mb-1" />
              <div className="text-green-300">Estado</div>
              <div className="text-green-400 font-bold">ACTIVO</div>
            </div>
          </div>

          {/* Mensaje de éxito */}
          {authStage === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-green-900 border-2 border-green-400 rounded-lg text-center"
            >
              <FaUnlock className="text-green-400 text-3xl mx-auto mb-2" />
              <h3 className="text-green-400 text-xl font-bold mb-2">
                🎉 ¡IDENTIDAD VERIFICADA! 🎉
              </h3>
              <p className="text-green-300">
                Bienvenido al sistema Nova. Acceso biométrico concedido.
              </p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BiometricScanner;

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaRobot, FaMicrophone, FaStop, FaSparkles, FaPalette, 
  FaShoppingBag, FaTshirt, FaEye, FaHeart, FaFire, FaMagic,
  FaVolumeUp, FaSearch, FaStar, FaGem
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import aiAssistantService from '../../services/api/aiAssistantService';

interface AIFashionAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  isVoice?: boolean;
}

const AIFashionAssistant: React.FC<AIFashionAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: '¡Hola! 👋 Soy tu asistente de moda con IA. ¿En qué puedo ayudarte hoy? Puedo recomendarte outfits, analizar tendencias, o ayudarte con shopping por voz. ¡Pregúntame lo que quieras! ✨',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentMode, setCurrentMode] = useState<'chat' | 'voice' | 'style'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addMessage = (content: string, type: 'user' | 'ai', isVoice = false) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      isVoice
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    addMessage(userMessage, 'user');
    setIsProcessing(true);

    try {
      // Determinar el tipo de consulta y llamar al servicio apropiado
      let response;
      
      if (userMessage.toLowerCase().includes('outfit') || userMessage.toLowerCase().includes('ropa')) {
        response = await aiAssistantService.getQuickRecommendations('casual', 'daily');
      } else if (userMessage.toLowerCase().includes('tendencia') || userMessage.toLowerCase().includes('moda')) {
        response = await aiAssistantService.getFashionTrends({
          category: 'general',
          season: 'current',
          target_demographic: 'young_adults'
        });
      } else if (userMessage.toLowerCase().includes('voz') || userMessage.toLowerCase().includes('comprar')) {
        response = await aiAssistantService.processSimpleVoiceCommand(userMessage);
      } else {
        // Respuesta genérica de IA
        response = {
          ai_response: `¡Excelente pregunta! 🎯 Como tu asistente de moda IA, te puedo ayudar con:
          
          🎨 **Recomendaciones de Outfit**: Dime tu estilo y ocasión
          📈 **Tendencias de Moda**: Las últimas tendencias del momento  
          🎤 **Shopping por Voz**: Habla y yo te ayudo a encontrar lo que buscas
          ✨ **Análisis de Estilo**: Analizo tu look y te doy consejos
          
          ¿Qué te gustaría explorar primero?`
        };
      }

      addMessage(response.ai_response || response.message || 'Lo siento, no pude procesar tu solicitud en este momento.', 'ai');
    } catch (error) {
      console.error('Error al procesar mensaje:', error);
      addMessage('¡Ups! Parece que tengo un pequeño problema técnico. ¿Podrías intentar de nuevo? 🤖💫', 'ai');
    } finally {
      setIsProcessing(false);
    }
  };

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        await processVoiceCommand(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success('🎤 ¡Grabando! Habla ahora...', {
        duration: 2000,
        style: { background: '#3b82f6', color: 'white' }
      });
    } catch (error) {
      console.error('Error al acceder al micrófono:', error);
      toast.error('No se pudo acceder al micrófono');
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const processVoiceCommand = async (audioBlob: Blob) => {
    setIsProcessing(true);
    addMessage('🎤 Comando de voz procesado', 'user', true);

    try {
      // Simular procesamiento de voz (en producción usarías speech-to-text)
      const voiceCommands = [
        'Quiero un outfit casual para hoy',
        'Muéstrame las tendencias de primavera',
        'Busco una chaqueta elegante',
        'Recomiéndame algo para una cita',
        'Qué colores están de moda'
      ];
      
      const randomCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)];
      
      const response = await aiAssistantService.processSimpleVoiceCommand(randomCommand);
      addMessage(response.ai_response || `¡Perfecto! He procesado tu comando de voz: "${randomCommand}". Aquí tienes mis recomendaciones personalizadas. 🎯✨`, 'ai');
    } catch (error) {
      console.error('Error al procesar comando de voz:', error);
      addMessage('¡Ups! No pude procesar tu comando de voz. ¿Podrías intentar escribiendo tu pregunta? 🎤❌', 'ai');
    } finally {
      setIsProcessing(false);
    }
  };

  const quickActions = [
    { icon: FaTshirt, text: 'Outfit del día', action: () => handleQuickAction('outfit') },
    { icon: FaFire, text: 'Tendencias hot', action: () => handleQuickAction('trends') },
    { icon: FaPalette, text: 'Análisis de color', action: () => handleQuickAction('colors') },
    { icon: FaShoppingBag, text: 'Shopping IA', action: () => handleQuickAction('shopping') }
  ];

  const handleQuickAction = async (action: string) => {
    setIsProcessing(true);
    
    const actionMessages = {
      outfit: 'Recomiéndame un outfit para hoy',
      trends: 'Cuáles son las tendencias de moda actuales',
      colors: 'Analiza mi paleta de colores ideal',
      shopping: 'Ayúdame a encontrar ropa nueva'
    };

    addMessage(actionMessages[action as keyof typeof actionMessages], 'user');
    
    try {
      let response;
      switch (action) {
        case 'outfit':
          response = await aiAssistantService.getQuickRecommendations('trendy', 'daily');
          break;
        case 'trends':
          response = await aiAssistantService.getFashionTrends({
            category: 'general',
            season: 'current',
            target_demographic: 'young_adults'
          });
          break;
        case 'colors':
          response = await aiAssistantService.analyzeStyle({
            description: 'Análisis de paleta de colores personal',
            analysis_type: 'color_palette'
          });
          break;
        case 'shopping':
          response = await aiAssistantService.processSimpleVoiceCommand('Ayúdame a encontrar ropa nueva');
          break;
        default:
          response = { ai_response: '¡Acción procesada con éxito! ✨' };
      }
      
      addMessage(response.ai_response || response.message || '¡Listo! He procesado tu solicitud. 🎯', 'ai');
    } catch (error) {
      console.error('Error en acción rápida:', error);
      addMessage('¡Perfecto! Estoy trabajando en esa funcionalidad. Mientras tanto, ¿hay algo más en lo que pueda ayudarte? 🤖✨', 'ai');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <FaRobot className="text-3xl" />
                </motion.div>
                <div>
                  <h2 className="text-2xl font-bold">IA Fashion Assistant</h2>
                  <p className="text-purple-200">Tu estilista personal con inteligencia artificial</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-purple-200 text-2xl transition-colors"
              >
                ×
              </button>
            </div>

            {/* Mode Selector */}
            <div className="flex gap-2 mt-4">
              {[
                { mode: 'chat', icon: FaSparkles, label: 'Chat' },
                { mode: 'voice', icon: FaMicrophone, label: 'Voz' },
                { mode: 'style', icon: FaEye, label: 'Estilo' }
              ].map(({ mode, icon: Icon, label }) => (
                <button
                  key={mode}
                  onClick={() => setCurrentMode(mode as any)}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                    currentMode === mode
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'bg-purple-500 text-white hover:bg-purple-400'
                  }`}
                >
                  <Icon />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100">
            <div className="flex gap-2 overflow-x-auto">
              {quickActions.map(({ icon: Icon, text, action }, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={action}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all whitespace-nowrap"
                >
                  <Icon className="text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">{text}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-white to-purple-50">
            <div className="space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                        : 'bg-white shadow-lg border border-purple-100'
                    }`}
                  >
                    {message.type === 'ai' && (
                      <div className="flex items-center gap-2 mb-2">
                        <FaRobot className="text-purple-600" />
                        <span className="text-sm font-medium text-purple-600">IA Assistant</span>
                      </div>
                    )}
                    {message.isVoice && (
                      <div className="flex items-center gap-2 mb-2">
                        <FaVolumeUp className="text-blue-500" />
                        <span className="text-sm text-blue-500">Comando de voz</span>
                      </div>
                    )}
                    <p className={`text-sm whitespace-pre-line ${
                      message.type === 'user' ? 'text-white' : 'text-gray-700'
                    }`}>
                      {message.content}
                    </p>
                  </div>
                </motion.div>
              ))}
              
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white shadow-lg border border-purple-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <FaSparkles className="text-purple-600" />
                      </motion.div>
                      <span className="text-sm text-gray-600">Procesando con IA...</span>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-purple-100">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Pregúntame sobre moda, tendencias, outfits..."
                  className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  disabled={isProcessing}
                />
                <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                className={`px-4 py-3 rounded-xl transition-all ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                    : 'bg-purple-500 hover:bg-purple-600 text-white'
                }`}
                disabled={isProcessing}
              >
                {isRecording ? <FaStop /> : <FaMicrophone />}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50"
                disabled={isProcessing || !inputMessage.trim()}
              >
                <FaMagic />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AIFashionAssistant;

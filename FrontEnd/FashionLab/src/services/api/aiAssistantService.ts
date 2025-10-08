// Servicio para conectar con la IA Fashion Assistant del backend
export interface OutfitRecommendationRequest {
  user_preferences: {
    style: string;
    colors: string[];
    occasion: string;
    budget_range: string;
    size: string;
  };
  weather_conditions?: {
    temperature: number;
    weather: string;
    season: string;
  };
  body_type?: string;
  skin_tone?: string;
}

export interface VoiceShoppingRequest {
  voice_command: string;
  user_context: {
    previous_purchases: string[];
    preferences: string[];
    budget: number;
  };
}

export interface FashionTrendRequest {
  category: string;
  season: string;
  target_demographic: string;
}

export interface StyleAnalysisRequest {
  image_url?: string;
  description: string;
  analysis_type: 'color_palette' | 'style_classification' | 'outfit_rating' | 'improvement_suggestions';
}

class AIAssistantService {
  private baseURL = '/api/v1/ai-assistant';

  private async makeRequest<T>(endpoint: string, data: any): Promise<T> {
    const token = localStorage.getItem('authToken');
    
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  // 🎯 Recomendaciones de outfit personalizadas
  async getOutfitRecommendations(request: OutfitRecommendationRequest) {
    return this.makeRequest('/outfit-recommendations', request);
  }

  // 🎤 Shopping por voz épico
  async processVoiceCommand(request: VoiceShoppingRequest) {
    return this.makeRequest('/voice-shopping', request);
  }

  // 📈 Análisis de tendencias fashion
  async getFashionTrends(request: FashionTrendRequest) {
    return this.makeRequest('/fashion-trends', request);
  }

  // 🎨 Análisis de estilo con IA
  async analyzeStyle(request: StyleAnalysisRequest) {
    return this.makeRequest('/style-analysis', request);
  }

  // 🔥 Obtener recomendaciones rápidas
  async getQuickRecommendations(style: string, occasion: string) {
    return this.getOutfitRecommendations({
      user_preferences: {
        style,
        colors: [],
        occasion,
        budget_range: 'medium',
        size: 'M'
      }
    });
  }

  // 🎵 Procesar comando de voz simple
  async processSimpleVoiceCommand(command: string) {
    return this.processVoiceCommand({
      voice_command: command,
      user_context: {
        previous_purchases: [],
        preferences: [],
        budget: 1000
      }
    });
  }
}

export const aiAssistantService = new AIAssistantService();
export default aiAssistantService;
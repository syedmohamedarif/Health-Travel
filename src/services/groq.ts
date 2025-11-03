import Groq from 'groq-sdk';

// Check for API key early
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const groq = new Groq({
  apiKey: GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  id?: string;
}

export interface UserProfile {
  healthConditions: Array<{
    id: string;
    name: string;
    severity: string;
  }>;
  preferences: {
    travelType: string;
    activityLevel: string;
    climate: string;
    budget: string;
    dietaryNeeds: string[];
  };
  name: string;
  age: number;
}

export class HealthTravelAssistant {
  private systemPrompt: string;

  constructor() {
    this.systemPrompt = `You are a specialized Health Travel Assistant AI designed to help users with health conditions plan safe and enjoyable travel experiences. Your expertise includes:

1. Health-aware travel recommendations
2. Accessibility information for destinations
3. Emergency healthcare guidance
4. Dietary accommodation advice
5. Activity suitability based on health conditions
6. Travel safety tips for specific medical conditions

Guidelines:
- Always prioritize user safety and health
- Provide specific, actionable advice
- Recommend consulting healthcare providers when appropriate
- Be empathetic and understanding of health limitations
- Offer alternatives when activities may not be suitable
- Include emergency preparedness information
- Consider cultural and regional health practices
- Keep responses concise and helpful
- Focus on practical travel advice

Remember: You provide travel guidance, not medical diagnosis or treatment advice.`;
  }

  // Check if API key is configured
  isApiKeyConfigured(): boolean {
    return !!(GROQ_API_KEY && GROQ_API_KEY.trim().length > 0);
  }

  async generateResponse(
    messages: ChatMessage[],
    userProfile?: UserProfile
  ): Promise<string> {
    // Check for API key before attempting the call
    if (!this.isApiKeyConfigured()) {
      return "⚠️ Groq API key is not configured. Please add your free Groq API key to the .env file:\n\nVITE_GROQ_API_KEY=your_groq_api_key_here\n\nGet your free API key from: https://console.groq.com/";
    }

    // Try models in order of preference (with fallback)
    const models = [
      "llama-3.1-8b-instant",      // Fast and reliable
      "llama3-8b-8192",             // Fallback option
      "llama3-70b-8192",            // More powerful fallback
      "llama-3.1-70b-versatile"     // Last resort
    ];

    let lastError: Error | null = null;

    for (const model of models) {
      try {
        const contextualSystemPrompt = this.buildContextualPrompt(userProfile);
        
        const completion = await groq.chat.completions.create({
          messages: [
            { role: "system", content: contextualSystemPrompt },
            ...messages.map(msg => ({
              role: msg.role,
              content: msg.content
            }))
          ],
          model: model,
          max_tokens: 500,
          temperature: 0.7,
          top_p: 1,
          stream: false,
        });

        return completion.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Please try again.";
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        console.error(`Groq API Error with model ${model}:`, error);
        
        // If it's an authentication error, don't try other models
        if (error instanceof Error) {
          const errorMessage = error.message.toLowerCase();
          if (errorMessage.includes('api key') || errorMessage.includes('authentication') || errorMessage.includes('unauthorized')) {
            break; // Stop trying other models
          }
        }
        
        // Continue to next model if this one failed
        continue;
      }
    }

    // If we get here, all models failed
    console.error('Groq API Error (all models failed):', lastError);
    
    if (lastError instanceof Error) {
      const errorMessage = lastError.message.toLowerCase();
      
      // API key related errors
      if (errorMessage.includes('api key') || errorMessage.includes('authentication') || errorMessage.includes('unauthorized') || errorMessage.includes('401')) {
        return "❌ Invalid or missing Groq API key. Please check your .env file and ensure VITE_GROQ_API_KEY is set correctly. Get a free API key from: https://console.groq.com/";
      }
      
      // Rate limiting errors
      if (errorMessage.includes('rate limit') || errorMessage.includes('too many requests') || errorMessage.includes('429')) {
        return "⏳ I'm currently experiencing high demand. Please wait a moment and try again.";
      }
      
      // Network errors
      if (errorMessage.includes('network') || errorMessage.includes('fetch') || errorMessage.includes('connection') || errorMessage.includes('enotfound')) {
        return "🌐 Network error. Please check your internet connection and try again.";
      }
      
      // Model-specific errors
      if (errorMessage.includes('model') || errorMessage.includes('not found') || errorMessage.includes('404')) {
        return "⚠️ The AI model configuration needs to be updated. Please check the console for details or try again later.";
      }
      
      // Timeout errors
      if (errorMessage.includes('timeout') || errorMessage.includes('timed out')) {
        return "⏱️ Request timed out. Please try again.";
      }
      
      // Show actual error in development for debugging
      if (import.meta.env.DEV) {
        return `⚠️ API Error: ${lastError.message}\n\nPlease check:\n1. Your Groq API key is valid\n2. Your internet connection\n3. The Groq service status\n\nGet help at: https://console.groq.com/`;
      }
    }
    
    // Generic fallback with helpful message
    return "⚠️ I'm experiencing technical difficulties. Please verify:\n\n1. Your Groq API key is correctly set in the .env file\n2. Your internet connection is working\n3. Try refreshing the page or restarting the dev server\n\nIf the problem persists, visit https://console.groq.com/ to check your API key status.";
  }

  private buildContextualPrompt(userProfile?: UserProfile): string {
    if (!userProfile) {
      return this.systemPrompt + "\n\nNote: User has not provided health profile information yet.";
    }

    const healthConditions = userProfile.healthConditions.map(c => `${c.name} (${c.severity} severity)`).join(', ');
    const preferences = `Travel Type: ${userProfile.preferences.travelType}, Activity Level: ${userProfile.preferences.activityLevel}, Climate: ${userProfile.preferences.climate}, Budget: ${userProfile.preferences.budget}`;
    const dietary = userProfile.preferences.dietaryNeeds.length > 0 ? `Dietary Needs: ${userProfile.preferences.dietaryNeeds.join(', ')}` : 'No specific dietary needs';

    return `${this.systemPrompt}

Current User Profile:
- Name: ${userProfile.name}, Age: ${userProfile.age}
- Health Conditions: ${healthConditions || 'None specified'}
- Travel Preferences: ${preferences}
- ${dietary}

Tailor your responses to this user's specific health conditions and preferences. Provide personalized recommendations while maintaining safety as the top priority.`;
  }

  generateQuickSuggestions(userProfile?: UserProfile): string[] {
    const baseSuggestions = [
      "What destinations are safe for my health conditions?",
      "Suggest low-impact activities for me",
      "What should I pack for my health needs?",
      "How to find hospitals at my destination?",
      "Weather and air quality concerns",
      "Emergency preparedness tips"
    ];

    if (!userProfile || userProfile.healthConditions.length === 0) {
      return baseSuggestions;
    }

    const conditionSpecific: { [key: string]: string[] } = {
      'asthma': [
        "Best destinations with clean air for asthma",
        "Air quality monitoring during travel",
        "Asthma-friendly activities and accommodations"
      ],
      'heart-disease': [
        "Heart-safe destinations and activities",
        "Managing heart medication while traveling",
        "Low-altitude destinations for heart patients"
      ],
      'diabetes': [
        "Diabetic-friendly restaurants and food options",
        "Managing blood sugar during travel",
        "Time zone changes and diabetes medication"
      ],
      'mobility-impairment': [
        "Wheelchair accessible destinations",
        "Accessible transportation options",
        "Barrier-free activities and attractions"
      ]
    };

    const customSuggestions = userProfile.healthConditions
      .flatMap(condition => conditionSpecific[condition.id] || [])
      .slice(0, 3);

    return [...customSuggestions, ...baseSuggestions.slice(0, 3)];
  }
}

export const healthTravelAssistant = new HealthTravelAssistant();
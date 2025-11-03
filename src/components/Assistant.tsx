import React, { useState } from 'react';
import { MessageCircle, Send, Bot, User, Heart, MapPin, Activity, Shield, Sun, Thermometer, Loader2, AlertTriangle } from 'lucide-react';
import { UserProfile } from '../types';
import { healthTravelAssistant, ChatMessage } from '../services/groq';
import { LoadingSpinner } from './LoadingSpinner';

interface AssistantProps {
  profile: UserProfile | null;
}

export const Assistant: React.FC<AssistantProps> = ({ profile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: profile 
        ? `Hello ${profile.name}! I'm your HealthTravel Assistant. I can help you with personalized travel advice based on your health conditions. How can I assist you today?`
        : "Hello! I'm your HealthTravel Assistant. Please create your health profile first to get personalized recommendations.",
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [groqKeyError, setGroqKeyError] = useState(false);

  const healthTips = [
    {
      icon: Heart,
      title: "Health Monitoring",
      tip: "Always carry your medical records and emergency contacts when traveling."
    },
    {
      icon: Sun,
      title: "Weather Awareness",
      tip: "Check weather conditions and air quality before traveling to new destinations."
    },
    {
      icon: Thermometer,
      title: "Temperature Control",
      tip: "Stay hydrated and avoid extreme temperatures that may trigger health issues."
    },
    {
      icon: Activity,
      title: "Activity Planning",
      tip: "Plan activities according to your fitness level and health conditions."
    }
  ];

  const quickSuggestions = healthTravelAssistant.generateQuickSuggestions(profile);

  // Check API key configuration on component mount
  React.useEffect(() => {
    if (!healthTravelAssistant.isApiKeyConfigured()) {
      setGroqKeyError(true);
    }
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputMessage,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setGroqKeyError(false);

    try {
      const conversationHistory = messages.slice(-5); // Keep last 5 messages for context
      const response = await healthTravelAssistant.generateResponse(
        [...conversationHistory, userMessage],
        profile || undefined
      );

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setGroqKeyError(true);
      
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: "I'm having trouble connecting to my AI service. Please check if your Groq API key is configured correctly in the .env file, or try again later."
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Chat Interface */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-blue-600 px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">HealthTravel Assistant</h2>
                <p className="text-emerald-100 text-sm">Your personalized travel health advisor</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {groqKeyError && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-yellow-800">Groq API Configuration Required</h3>
                    <div className="mt-2 text-sm text-yellow-700">
                      <p>To use the AI assistant, please add your free Groq API key to the .env file:</p>
                      <code className="block mt-1 p-2 bg-yellow-100 rounded text-xs">
                        VITE_GROQ_API_KEY=your_groq_api_key_here
                      </code>
                      <p className="mt-2">Get your free API key from: <a href="https://console.groq.com/" target="_blank" rel="noopener noreferrer" className="text-yellow-800 underline">https://console.groq.com/</a></p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {messages.map((message, index) => (
              <div
                key={message.id || index}
                className={`flex items-start space-x-3 ${
                  message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.role === 'user' 
                    ? 'bg-emerald-500' 
                    : 'bg-blue-500'
                }`}>
                  {message.role === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded-lg">
                  <div className="flex space-x-1">
                    <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
                    <span className="text-sm text-gray-600">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex space-x-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything about health-conscious travel..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-blue-600 text-white rounded-lg hover:from-emerald-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all"
              >
                {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Suggestions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2 text-emerald-600" />
              Quick Questions
            </h3>
            <div className="space-y-2">
              {quickSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickSuggestion(suggestion)}
                  className="w-full text-left p-3 text-sm bg-gray-50 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Health Tips */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-red-500" />
              Health Tips
            </h3>
            <div className="space-y-4">
              {healthTips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <tip.icon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{tip.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{tip.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Status */}
          {profile && (
            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Profile</h3>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Conditions:</span> {profile.healthConditions.length}</p>
                <p><span className="font-medium">Travel Type:</span> {profile.preferences.travelType}</p>
                <p><span className="font-medium">Activity Level:</span> {profile.preferences.activityLevel}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
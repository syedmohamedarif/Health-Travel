import axios from 'axios';
import { UserProfile, Destination, Activity, Restaurant, HealthcareProvider } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock API responses for demo purposes
const mockDelay = (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export class ApiService {
  // User Profile Management
  static async saveUserProfile(profile: UserProfile): Promise<UserProfile> {
    await mockDelay(500);
    localStorage.setItem('userProfile', JSON.stringify(profile));
    return profile;
  }

  static async getUserProfile(): Promise<UserProfile | null> {
    await mockDelay(300);
    const stored = localStorage.getItem('userProfile');
    return stored ? JSON.parse(stored) : null;
  }

  // Destinations
  static async getDestinations(filters?: {
    healthConditions?: string[];
    climate?: string;
    accessibility?: string;
  }): Promise<Destination[]> {
    await mockDelay(800);
    // In a real app, this would filter based on the API response
    const { destinations } = await import('../data/destinations');
    return destinations;
  }

  static async getDestinationDetails(id: string): Promise<Destination | null> {
    await mockDelay(500);
    const { destinations } = await import('../data/destinations');
    return destinations.find(d => d.id === id) || null;
  }

  // Activities
  static async getActivities(filters?: {
    healthConditions?: string[];
    riskLevel?: string;
    physicalDemand?: string;
  }): Promise<Activity[]> {
    await mockDelay(600);
    const { activities } = await import('../data/activities');
    return activities;
  }

  // Restaurants
  static async getRestaurants(filters?: {
    city?: string;
    cuisine?: string;
    dietaryOptions?: string[];
  }): Promise<Restaurant[]> {
    await mockDelay(700);
    const { restaurants } = await import('../data/restaurants');
    return restaurants;
  }

  // Healthcare Providers
  static async getHealthcareProviders(filters?: {
    city?: string;
    type?: string;
    specialties?: string[];
  }): Promise<HealthcareProvider[]> {
    await mockDelay(900);
    const { healthcareProviders } = await import('../data/healthcareProviders');
    return healthcareProviders;
  }

  // Emergency Services
  static async getEmergencyContacts(country: string): Promise<any> {
    await mockDelay(400);
    // Mock emergency data
    return {
      emergencyNumber: country === 'India' ? '108' : '112',
      ambulance: country === 'India' ? '102' : '911',
      police: country === 'India' ? '100' : '911',
      fire: country === 'India' ? '101' : '911'
    };
  }

  // Weather and Air Quality
  static async getWeatherData(location: string): Promise<any> {
    const weatherApiKey = import.meta.env.VITE_WEATHER_API_KEY;
    
    if (weatherApiKey && weatherApiKey !== 'your_openweather_api_key_here') {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${weatherApiKey}&units=metric`
        );
        const data = await response.json();
        
        return {
          temperature: Math.round(data.main.temp),
          humidity: data.main.humidity,
          airQuality: data.main.aqi || 'good',
          conditions: data.weather[0].description
        };
      } catch (error) {
        console.warn('Weather API failed, using mock data:', error);
      }
    }
    
    // Fallback to mock weather data
    await mockDelay(600);
    return {
      temperature: Math.floor(Math.random() * 15) + 20,
      humidity: Math.floor(Math.random() * 40) + 40,
      airQuality: ['excellent', 'good', 'moderate'][Math.floor(Math.random() * 3)],
      conditions: ['sunny', 'partly cloudy', 'cloudy'][Math.floor(Math.random() * 3)]
    };
  }

  // Recommendations
  static async getPersonalizedRecommendations(profile: UserProfile): Promise<{
    destinations: Destination[];
    activities: Activity[];
    restaurants: Restaurant[];
  }> {
    await mockDelay(1200);
    
    const [destinations, activities, restaurants] = await Promise.all([
      this.getDestinations(),
      this.getActivities(),
      this.getRestaurants()
    ]);

    // Apply basic filtering based on health conditions
    const userConditionIds = profile.healthConditions.map(c => c.id);
    
    const filteredDestinations = destinations.filter(dest => 
      !userConditionIds.some(conditionId => dest.restrictions.includes(conditionId))
    ).slice(0, 6);

    const filteredActivities = activities.filter(activity => 
      !userConditionIds.some(conditionId => activity.restrictions.includes(conditionId))
    ).slice(0, 8);

    const filteredRestaurants = restaurants.filter(restaurant => 
      profile.preferences.dietaryNeeds.some(need => 
        restaurant.dietaryOptions.some(option => 
          option.toLowerCase().includes(need.toLowerCase())
        )
      )
    ).slice(0, 6);

    return {
      destinations: filteredDestinations,
      activities: filteredActivities,
      restaurants: filteredRestaurants
    };
  }
}
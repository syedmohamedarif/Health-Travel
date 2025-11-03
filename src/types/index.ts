export interface HealthCondition {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high';
  restrictions: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  nationality: string;
  healthConditions: HealthCondition[];
  preferences: {
    travelType: 'nature' | 'city' | 'mixed';
    activityLevel: 'relaxation' | 'moderate' | 'adventure';
    climate: 'tropical' | 'temperate' | 'cold' | 'any';
    budget: 'low' | 'medium' | 'high';
    dietaryNeeds: string[];
  };
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  healthScore: number;
  airQuality: 'excellent' | 'good' | 'moderate' | 'poor';
  altitude: number;
  accessibility: 'full' | 'partial' | 'limited';
  nearbyHospitals: number;
  climate: string;
  restrictions: string[];
  suitableFor: string[];
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  suitableFor: string[];
  restrictions: string[];
  duration: string;
  physicalDemand: 'low' | 'medium' | 'high';
}

export interface Restaurant {
  id: string;
  name: string;
  location: string;
  cuisine: string;
  dietaryOptions: string[];
  healthRating: number;
  accessibility: boolean;
  priceRange: '$' | '$$' | '$$$';
  specialFeatures: string[];
  medicalSupport: boolean;
}

export interface EmergencyInfo {
  country: string;
  emergencyNumber: string;
  hospitals: Array<{
    name: string;
    address: string;
    phone: string;
    specialties: string[];
  }>;
  pharmacies: Array<{
    name: string;
    address: string;
    hours: string;
  }>;
}

export interface HealthcareProvider {
  id: string;
  name: string;
  type: 'hospital' | 'clinic' | 'pharmacy' | 'diagnostic';
  address: string;
  phone: string;
  city: string;
  state: string;
  specialties: string[];
  rating: number;
  accessibility: boolean;
  emergencyServices: boolean;
  insuranceAccepted: string[];
}
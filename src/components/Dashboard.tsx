import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';
import { Heart, MapPin, Activity, Shield, TrendingUp, Users, Calendar, Award } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { ApiService } from '../services/api';
import { LoadingSpinner } from './LoadingSpinner';

interface DashboardProps {
  profile: UserProfile | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ profile }) => {
  const navigate = useNavigate();
  
  const { data: recommendations, loading } = useApi(
    () => profile ? ApiService.getPersonalizedRecommendations(profile) : Promise.resolve(null),
    [profile]
  );

  const stats = [
    { 
      label: 'Safe Destinations', 
      value: recommendations?.destinations.length.toString() || '0', 
      icon: MapPin, 
      color: 'text-emerald-600',
      description: 'Destinations matching your health profile'
    },
    { 
      label: 'Suitable Activities', 
      value: recommendations?.activities.length.toString() || '0', 
      icon: Activity, 
      color: 'text-blue-600',
      description: 'Activities safe for your conditions'
    },
    { 
      label: 'Health Score', 
      value: profile ? calculateHealthScore(profile) + '%' : '0%', 
      icon: Heart, 
      color: 'text-red-500',
      description: 'Your travel readiness score'
    },
    { 
      label: 'Recommended Restaurants', 
      value: recommendations?.restaurants.length.toString() || '0', 
      icon: Shield, 
      color: 'text-purple-600',
      description: 'Restaurants with dietary accommodations'
    }
  ];

  const quickActions = [
    { 
      title: 'Find Destinations', 
      desc: 'Discover health-safe travel spots', 
      action: () => navigate('/destinations'), 
      color: 'from-emerald-500 to-teal-600',
      icon: MapPin
    },
    { 
      title: 'Browse Activities', 
      desc: 'Explore suitable activities', 
      action: () => navigate('/activities'), 
      color: 'from-blue-500 to-indigo-600',
      icon: Activity
    },
    { 
      title: 'Find Restaurants', 
      desc: 'Healthy dining options', 
      action: () => navigate('/restaurants'), 
      color: 'from-orange-500 to-red-600',
      icon: Shield
    },
    { 
      title: 'Emergency Info', 
      desc: 'Access emergency contacts', 
      action: () => navigate('/emergency'), 
      color: 'from-red-500 to-pink-600',
      icon: Heart
    },
  ];

  function calculateHealthScore(profile: UserProfile): number {
    let score = 100;
    
    // Deduct points for health conditions based on severity
    profile.healthConditions.forEach(condition => {
      switch (condition.severity) {
        case 'high':
          score -= 15;
          break;
        case 'medium':
          score -= 10;
          break;
        case 'low':
          score -= 5;
          break;
      }
    });
    
    // Add points for having preferences set
    if (profile.preferences.dietaryNeeds.length > 0) score += 5;
    if (profile.preferences.travelType) score += 5;
    
    return Math.max(60, Math.min(100, score));
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to HealthTravel</h2>
          <p className="text-gray-600 mb-8">Create your health profile to get personalized travel recommendations</p>
          <button
            onClick={() => navigate('/profile')}
            className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-medium rounded-lg hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all shadow-lg"
          >
            Create Health Profile
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner text="Loading your personalized dashboard..." />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {profile.name}!</h1>
            <p className="text-emerald-100">Your personalized travel dashboard is ready</p>
            <p className="text-emerald-100 text-sm mt-1">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold">{profile.healthConditions.length}</div>
              <div className="text-sm text-emerald-100">Health Conditions Monitored</div>
            </div>
            <Heart className="w-12 h-12 text-white/80" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div className="mt-4 bg-gray-50 rounded-lg p-2">
              <div className={`h-2 rounded-full ${stat.color.replace('text-', 'bg-').replace('-600', '-200')}`} style={{width: `${Math.min(100, parseInt(stat.value) || 50)}%`}}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Health Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-emerald-600" />
            Your Health Summary
          </h3>
          <div className="space-y-4">
            {profile.healthConditions.length > 0 ? (
              profile.healthConditions.map((condition) => (
                <div key={condition.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      condition.severity === 'high' ? 'bg-red-500' :
                      condition.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <span className="font-medium text-gray-900">{condition.name}</span>
                  </div>
                  <span className="text-sm text-gray-600 capitalize">{condition.severity}</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No health conditions specified</p>
              </div>
            )}
          </div>
          
          {/* Recent Recommendations */}
          {recommendations && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-blue-600" />
                Top Recommendations
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-3 bg-emerald-50 rounded-lg">
                  <p className="text-sm font-medium text-emerald-800">{recommendations.destinations[0]?.name}</p>
                  <p className="text-xs text-emerald-600">Top Destination</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-800">{recommendations.activities[0]?.name}</p>
                  <p className="text-xs text-blue-600">Recommended Activity</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm font-medium text-purple-800">{recommendations.restaurants[0]?.name}</p>
                  <p className="text-xs text-purple-600">Suitable Restaurant</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Users className="w-5 h-5 mr-2 text-blue-600" />
            Travel Preferences
          </h3>
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm text-blue-800">Profile created: {new Date().toLocaleDateString()}</span>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Travel Type</span>
              <p className="font-medium text-gray-900 capitalize">{profile.preferences.travelType}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Activity Level</span>
              <p className="font-medium text-gray-900 capitalize">{profile.preferences.activityLevel}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Climate</span>
              <p className="font-medium text-gray-900 capitalize">{profile.preferences.climate}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Budget</span>
              <p className="font-medium text-gray-900 capitalize">{profile.preferences.budget}</p>
            </div>
            {profile.preferences.dietaryNeeds.length > 0 && (
              <div>
                <span className="text-sm text-gray-600">Dietary Needs</span>
                <p className="font-medium text-gray-900">{profile.preferences.dietaryNeeds.join(', ')}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <div
            key={index}
            onClick={action.action}
            className={`bg-gradient-to-br ${action.color} rounded-xl p-6 text-white cursor-pointer transform hover:scale-105 transition-all shadow-lg hover:shadow-xl`}
          >
            <div className="flex items-center justify-between mb-4">
              <action.icon className="w-8 h-8" />
              <div className="w-2 h-2 bg-white/30 rounded-full"></div>
            </div>
            <h4 className="text-lg font-semibold mb-2">{action.title}</h4>
            <p className="text-sm opacity-90">{action.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
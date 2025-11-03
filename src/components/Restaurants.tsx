import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Utensils, Star, MapPin, Shield, Heart, Filter, Accessibility, Search, Phone, ExternalLink } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { UserProfile } from '../types';
import { useApi } from '../hooks/useApi';
import { ApiService } from '../services/api';
import { LoadingSpinner } from './LoadingSpinner';

interface RestaurantsProps {
  profile: UserProfile | null;
}

export const Restaurants: React.FC<RestaurantsProps> = ({ profile }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('All Cities');
  const [cuisineFilter, setCuisineFilter] = useState('All Cuisines');
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  
  const { data: restaurantsData, loading } = useApi(
    () => ApiService.getRestaurants(),
    []
  );

  const cities = ['All Cities', ...Array.from(new Set((restaurantsData || []).map(r => r.location)))];
  const cuisines = ['All Cuisines', ...Array.from(new Set((restaurantsData || []).map(r => r.cuisine)))];

  const filteredRestaurants = useMemo(() => {
    if (!profile || !restaurantsData) return restaurantsData || [];

    return restaurantsData.map(restaurant => {
      const userDietaryNeeds = profile.preferences.dietaryNeeds || [];
      const hasMatchingDietary = userDietaryNeeds.some(need => 
        restaurant.dietaryOptions.some(option => 
          option.toLowerCase().includes(need.toLowerCase()) || 
          need.toLowerCase().includes(option.toLowerCase())
        )
      );
      
      let suitabilityScore = restaurant.healthRating * 10;
      if (hasMatchingDietary) suitabilityScore += 15;
      if (restaurant.accessibility && profile.healthConditions.some(c => c.id === 'mobility-impairment')) {
        suitabilityScore += 10;
      }
      if (restaurant.medicalSupport) suitabilityScore += 5;

      // Health condition specific scoring
      if (profile.healthConditions.some(c => c.id === 'diabetes')) {
        if (restaurant.dietaryOptions.includes('Diabetic-friendly')) suitabilityScore += 20;
        if (restaurant.dietaryOptions.includes('Low-sugar')) suitabilityScore += 15;
      }
      
      if (profile.healthConditions.some(c => c.id === 'heart-disease')) {
        if (restaurant.dietaryOptions.includes('Heart-healthy')) suitabilityScore += 20;
        if (restaurant.dietaryOptions.includes('Low-sodium')) suitabilityScore += 15;
      }

      return {
        ...restaurant,
        hasMatchingDietary,
        suitabilityScore: Math.min(100, suitabilityScore)
      };
    }).filter(restaurant => {
      // Search filter
      const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           restaurant.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;
      
      // Category filters
      if (filter === 'suitable') return restaurant.hasMatchingDietary;
      if (filter === 'accessible') return restaurant.accessibility;
      if (filter === 'medical-support') return restaurant.medicalSupport;
      if (filter === 'high-rated') return restaurant.healthRating >= 8.5;
      if (filter === 'budget') return restaurant.priceRange === '$';
      if (filter === 'luxury') return restaurant.priceRange === '$$$';
      
      const matchesCity = cityFilter === 'All Cities' || restaurant.location === cityFilter;
      const matchesCuisine = cuisineFilter === 'All Cuisines' || restaurant.cuisine === cuisineFilter;
      
      return matchesCity && matchesCuisine;
    }).sort((a, b) => b.suitabilityScore - a.suitabilityScore);
  }, [profile, filter, cityFilter, cuisineFilter, searchTerm, restaurantsData]);

  const handleViewMenu = (restaurantId: string) => {
    navigate(`/restaurants/${restaurantId}`);
  };

  const handleCall = (restaurantId: string) => {
    // In a real app, this would initiate a phone call
    window.open('tel:+919876543210', '_self');
  };

  const getPriceRangeColor = (range: string) => {
    switch (range) {
      case '$': return 'text-green-600 bg-green-100';
      case '$$': return 'text-yellow-600 bg-yellow-100';
      case '$$$': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <Utensils className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Discover Health-Conscious Restaurants</h2>
          <p className="text-gray-600 mb-8">Create your health profile to get personalized restaurant recommendations</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner text="Loading restaurants..." />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Health-Conscious Restaurants</h1>
        <p className="text-gray-600 mb-6">Restaurants with dietary options tailored to your health needs</p>
        
        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search restaurants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            <option value="all">All Restaurants</option>
            <option value="suitable">Dietary Match</option>
            <option value="accessible">Wheelchair Accessible</option>
            <option value="medical-support">Medical Support</option>
            <option value="high-rated">Highly Rated (8.5+)</option>
            <option value="budget">Budget Friendly ($)</option>
            <option value="luxury">Luxury ($$$)</option>
          </select>
          
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          
          <select
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
          
          <button
            onClick={() => {
              setFilter('all');
              setSearchTerm('');
              setCityFilter('All Cities');
              setCuisineFilter('All Cuisines');
            }}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Clear Filters
          </button>
          </div>
          
          <div className="text-sm text-gray-600">
            Showing {filteredRestaurants.length} restaurants
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRestaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{restaurant.name}</h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{restaurant.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Utensils className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm text-emerald-700 font-medium">{restaurant.cuisine}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-600">{restaurant.suitabilityScore}%</div>
                  <div className="text-xs text-gray-500">Suitability</div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">{restaurant.healthRating}/10</span>
                  <span className="text-xs text-gray-500">Health Rating</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriceRangeColor(restaurant.priceRange)}`}>
                  {restaurant.priceRange}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-xs text-gray-500 font-medium mb-2">Dietary Options:</p>
                  <div className="flex flex-wrap gap-1">
                    {restaurant.dietaryOptions.slice(0, 4).map((option, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-1 rounded-full ${
                          profile.preferences.dietaryNeeds?.some(need => 
                            option.toLowerCase().includes(need.toLowerCase()) || 
                            need.toLowerCase().includes(option.toLowerCase())
                          ) ? 'bg-emerald-100 text-emerald-700 font-medium' : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {option}
                      </span>
                    ))}
                    {restaurant.dietaryOptions.length > 4 && (
                      <span className="text-xs text-gray-500">+{restaurant.dietaryOptions.length - 4} more</span>
                    )}
                  </div>
                </div>

                {restaurant.specialFeatures.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-2">Special Features:</p>
                    <div className="flex flex-wrap gap-1">
                      {restaurant.specialFeatures.slice(0, 2).map((feature, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {restaurant.accessibility && (
                    <div className="flex items-center">
                      <Accessibility className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-xs text-green-700">Accessible</span>
                    </div>
                  )}
                  {restaurant.medicalSupport && (
                    <div className="flex items-center">
                      <Shield className="w-4 h-4 text-blue-500 mr-1" />
                      <span className="text-xs text-blue-700">Medical Support</span>
                    </div>
                  )}
                </div>
              </div>

              {restaurant.hasMatchingDietary && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                  <p className="text-emerald-800 text-sm font-medium mb-1">Perfect Match!</p>
                  <p className="text-emerald-700 text-xs">This restaurant offers options that match your dietary preferences.</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => handleViewMenu(restaurant.id)}
                  className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-2 px-3 rounded-lg font-medium hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all flex items-center justify-center text-sm"
                >
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Menu
                </button>
                <button onClick={() => handleCall(restaurant.id)} className="bg-gray-600 text-white py-2 px-3 rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center justify-center text-sm">
                  <Phone className="w-4 h-4 mr-1" />
                  Call
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <div className="text-center py-12">
          <Utensils className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {searchTerm ? 'No restaurants match your search' : 'No restaurants found'}
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? `No results for "${searchTerm}"` : 'Try adjusting your filters to see more options.'}
          </p>
          <button onClick={() => { setFilter('all'); setSearchTerm(''); setCityFilter('All Cities'); setCuisineFilter('All Cuisines'); }} className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
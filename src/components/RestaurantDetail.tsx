import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Utensils, Star, MapPin, Phone, Clock, ArrowLeft, Accessibility, Shield, Heart, Globe, Calendar } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { Restaurant, UserProfile } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface RestaurantDetailProps {
  profile: UserProfile | null;
}

export const RestaurantDetail: React.FC<RestaurantDetailProps> = ({ profile }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('menu');

  useEffect(() => {
    const fetchRestaurant = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const found = restaurants.find(r => r.id === id);
      setRestaurant(found || null);
      setLoading(false);
    };

    fetchRestaurant();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Loading restaurant details..." />;
  }

  if (!restaurant) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <Utensils className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Restaurant Not Found</h2>
          <button
            onClick={() => navigate('/restaurants')}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Back to Restaurants
          </button>
        </div>
      </div>
    );
  }

  const getSuitabilityScore = () => {
    if (!profile) return restaurant.healthRating * 10;
    
    const userDietaryNeeds = profile.preferences.dietaryNeeds || [];
    const hasMatchingDietary = userDietaryNeeds.some(need => 
      restaurant.dietaryOptions.some(option => 
        option.toLowerCase().includes(need.toLowerCase()) || 
        need.toLowerCase().includes(option.toLowerCase())
      )
    );
    
    let score = restaurant.healthRating * 10;
    if (hasMatchingDietary) score += 15;
    if (restaurant.accessibility && profile.healthConditions.some(c => c.id === 'mobility-impairment')) {
      score += 10;
    }
    if (restaurant.medicalSupport) score += 5;
    
    return Math.min(100, score);
  };

  const suitabilityScore = getSuitabilityScore();
  const hasMatchingDietary = profile ? profile.preferences.dietaryNeeds?.some(need => 
    restaurant.dietaryOptions.some(option => 
      option.toLowerCase().includes(need.toLowerCase()) || 
      need.toLowerCase().includes(option.toLowerCase())
    )
  ) : false;

  const getPriceRangeColor = (range: string) => {
    switch (range) {
      case '$': return 'text-green-600 bg-green-100';
      case '$$': return 'text-yellow-600 bg-yellow-100';
      case '$$$': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const mockMenuItems = [
    { name: 'Grilled Salmon', price: '₹850', description: 'Heart-healthy omega-3 rich salmon with steamed vegetables', dietary: ['Heart-healthy', 'Low-sodium'] },
    { name: 'Quinoa Buddha Bowl', price: '₹650', description: 'Nutritious quinoa with fresh vegetables and tahini dressing', dietary: ['Vegan', 'Gluten-free', 'Diabetic-friendly'] },
    { name: 'Diabetic-Friendly Curry', price: '₹550', description: 'Low-sugar curry with lean protein and vegetables', dietary: ['Diabetic-friendly', 'Low-oil'] },
    { name: 'Mediterranean Salad', price: '₹450', description: 'Fresh greens with olive oil and herbs', dietary: ['Heart-healthy', 'Vegan', 'Low-sodium'] }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button
        onClick={() => navigate('/restaurants')}
        className="flex items-center text-emerald-600 hover:text-emerald-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Restaurants
      </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span className="text-orange-100">{restaurant.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Utensils className="w-5 h-5" />
                  <span className="text-orange-100">{restaurant.cuisine}</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-300" />
                  <span className="font-medium">{restaurant.healthRating}/10</span>
                  <span className="text-orange-100">Health Rating</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriceRangeColor(restaurant.priceRange)}`}>
                  {restaurant.priceRange}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{suitabilityScore}%</div>
              <div className="text-orange-100">Suitability Score</div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex space-x-1 mb-6 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('menu')}
                  className={`px-4 py-2 font-medium text-sm rounded-t-lg ${
                    activeTab === 'menu' 
                      ? 'bg-emerald-100 text-emerald-700 border-b-2 border-emerald-500' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Menu
                </button>
                <button
                  onClick={() => setActiveTab('dietary')}
                  className={`px-4 py-2 font-medium text-sm rounded-t-lg ${
                    activeTab === 'dietary' 
                      ? 'bg-emerald-100 text-emerald-700 border-b-2 border-emerald-500' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Dietary Options
                </button>
                <button
                  onClick={() => setActiveTab('info')}
                  className={`px-4 py-2 font-medium text-sm rounded-t-lg ${
                    activeTab === 'info' 
                      ? 'bg-emerald-100 text-emerald-700 border-b-2 border-emerald-500' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Information
                </button>
              </div>

              {activeTab === 'menu' && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Health-Conscious Menu</h3>
                  <div className="space-y-4">
                    {mockMenuItems.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-gray-900">{item.name}</h4>
                          <span className="font-bold text-emerald-600">{item.price}</span>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {item.dietary.map((diet, idx) => (
                            <span
                              key={idx}
                              className={`text-xs px-2 py-1 rounded-full ${
                                profile?.preferences.dietaryNeeds?.some(need => 
                                  diet.toLowerCase().includes(need.toLowerCase()) || 
                                  need.toLowerCase().includes(diet.toLowerCase())
                                ) ? 'bg-emerald-100 text-emerald-700 font-medium' : 'bg-blue-100 text-blue-700'
                              }`}
                            >
                              {diet}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'dietary' && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Dietary Accommodations</h3>
                  {hasMatchingDietary && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6">
                      <h4 className="text-emerald-800 font-medium mb-2">Perfect Match!</h4>
                      <p className="text-emerald-700 text-sm">This restaurant offers options that match your dietary preferences.</p>
                    </div>
                  )}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {restaurant.dietaryOptions.map((option, idx) => (
                      <div
                        key={idx}
                        className={`p-4 border-2 rounded-lg text-center ${
                          profile?.preferences.dietaryNeeds?.some(need => 
                            option.toLowerCase().includes(need.toLowerCase()) || 
                            need.toLowerCase().includes(option.toLowerCase())
                          ) ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <Heart className={`w-6 h-6 mx-auto mb-2 ${
                          profile?.preferences.dietaryNeeds?.some(need => 
                            option.toLowerCase().includes(need.toLowerCase()) || 
                            need.toLowerCase().includes(option.toLowerCase())
                          ) ? 'text-emerald-600' : 'text-gray-600'
                        }`} />
                        <span className="text-sm font-medium">{option}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'info' && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Restaurant Information</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Special Features</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {restaurant.specialFeatures.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <Shield className="w-5 h-5 text-blue-600" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Accessibility & Support</h4>
                      <div className="flex flex-wrap gap-4">
                        {restaurant.accessibility && (
                          <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg">
                            <Accessibility className="w-5 h-5 text-green-600" />
                            <span className="text-sm text-green-700">Wheelchair Accessible</span>
                          </div>
                        )}
                        {restaurant.medicalSupport && (
                          <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                            <Shield className="w-5 h-5 text-blue-600" />
                            <span className="text-sm text-blue-700">Medical Support Available</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-orange-600" />
                    <div>
                      <div className="font-medium text-gray-900">Call Restaurant</div>
                      <div className="text-sm text-gray-600">+91 98765 43210</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="font-medium text-gray-900">Hours</div>
                      <div className="text-sm text-gray-600">11:00 AM - 11:00 PM</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">Location</div>
                      <div className="text-sm text-gray-600">{restaurant.location}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Health Rating</span>
                    <span className="font-medium text-emerald-600">{restaurant.healthRating}/10</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Price Range</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriceRangeColor(restaurant.priceRange)}`}>
                      {restaurant.priceRange}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Cuisine Type</span>
                    <span className="font-medium">{restaurant.cuisine}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-medium hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Restaurant
                </button>
                <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 transition-all flex items-center justify-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Make Reservation
                </button>
                <button className="w-full bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center justify-center">
                  <Globe className="w-4 h-4 mr-2" />
                  View Website
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
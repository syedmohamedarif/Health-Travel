import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Guitar as Hospital, Accessibility, Wind, Mountain, CheckCircle, AlertTriangle, Filter, Search, Eye } from 'lucide-react';
import { destinations } from '../data/destinations';
import { UserProfile } from '../types';
import { useApi } from '../hooks/useApi';
import { ApiService } from '../services/api';
import { LoadingSpinner } from './LoadingSpinner';

interface DestinationsProps {
  profile: UserProfile | null;
}

export const Destinations: React.FC<DestinationsProps> = ({ profile }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  
  const { data: destinationsData, loading } = useApi(
    () => ApiService.getDestinations(),
    []
  );

  const filteredDestinations = useMemo(() => {
    if (!profile || !destinationsData) return destinationsData || [];

    return destinationsData.map(dest => {
      const userConditionIds = profile.healthConditions.map(c => c.id);
      const isRestricted = userConditionIds.some(conditionId => dest.restrictions.includes(conditionId));
      const isSuitable = userConditionIds.some(conditionId => dest.suitableFor.includes(conditionId));
      
      let compatibilityScore = dest.healthScore;
      if (isSuitable) compatibilityScore += 10;
      if (isRestricted) compatibilityScore -= 20;

      return {
        ...dest,
        isRestricted,
        isSuitable,
        compatibilityScore: Math.max(0, Math.min(100, compatibilityScore))
      };
    }).filter(dest => {
      // Search filter
      const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           dest.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;
      
      // Category filter
      if (filter === 'suitable') return dest.isSuitable && !dest.isRestricted;
      if (filter === 'safe') return !dest.isRestricted;
      if (filter === 'restricted') return dest.isRestricted;
      if (filter === 'accessible') return dest.accessibility === 'full';
      if (filter === 'high-rated') return dest.healthScore >= 85;
      return true;
    }).sort((a, b) => b.compatibilityScore - a.compatibilityScore);
  }, [profile, filter, searchTerm, destinationsData]);

  const handleViewDetails = async (destinationId: string) => {
    navigate(`/destinations/${destinationId}`);
  };
  
  const getAirQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'moderate': return 'text-yellow-600 bg-yellow-100';
      case 'poor': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getAccessibilityColor = (accessibility: string) => {
    switch (accessibility) {
      case 'full': return 'text-green-600 bg-green-100';
      case 'partial': return 'text-yellow-600 bg-yellow-100';
      case 'limited': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Discover Safe Destinations</h2>
          <p className="text-gray-600 mb-8">Create your health profile to get personalized destination recommendations</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner text="Loading destinations..." />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Health-Safe Destinations</h1>
        <p className="text-gray-600 mb-6">Destinations personalized for your health conditions and preferences</p>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>
            <div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="all">All Destinations</option>
                <option value="suitable">Highly Suitable</option>
                <option value="safe">Safe Options</option>
                <option value="accessible">Fully Accessible</option>
                <option value="high-rated">High Health Score</option>
                <option value="restricted">Check Restrictions</option>
              </select>
            </div>
            <div>
              <button
                onClick={() => {
                  setFilter('all');
                  setSearchTerm('');
                }}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'all' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4 mr-2 inline" />
            All Destinations
          </button>
          <button
            onClick={() => setFilter('suitable')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'suitable' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Highly Suitable
          </button>
          <button
            onClick={() => setFilter('accessible')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'accessible' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Fully Accessible
          </button>
          <button
            onClick={() => setFilter('safe')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'safe' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Safe Options
          </button>
          <button
            onClick={() => setFilter('high-rated')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'high-rated' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            High Health Score
          </button>
          <button
            onClick={() => setFilter('restricted')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'restricted' 
                ? 'bg-red-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Check Restrictions
          </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDestinations.map((destination) => (
          <div
            key={destination.id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            <div className="relative">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4">
                {destination.isRestricted ? (
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    Restricted
                  </div>
                ) : destination.isSuitable ? (
                  <div className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Suitable
                  </div>
                ) : (
                  <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    {destination.compatibilityScore}%
                  </div>
                )}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{destination.name}</h3>
                  <p className="text-gray-600">{destination.country}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-600">{destination.compatibilityScore}%</div>
                  <div className="text-xs text-gray-500">Compatibility</div>
                </div>
              </div>

              <p className="text-gray-700 text-sm mb-4 line-clamp-2">{destination.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Wind className="w-4 h-4 text-blue-500" />
                  <span className={`text-xs px-2 py-1 rounded-full ${getAirQualityColor(destination.airQuality)}`}>
                    {destination.airQuality}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Accessibility className="w-4 h-4 text-green-500" />
                  <span className={`text-xs px-2 py-1 rounded-full ${getAccessibilityColor(destination.accessibility)}`}>
                    {destination.accessibility}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mountain className="w-4 h-4 text-purple-500" />
                  <span className="text-xs text-gray-600">{destination.altitude}m</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Hospital className="w-4 h-4 text-red-500" />
                  <span className="text-xs text-gray-600">{destination.nearbyHospitals} hospitals</span>
                </div>
              </div>

              {destination.isRestricted && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                  <p className="text-red-800 text-sm font-medium mb-1">Health Restrictions</p>
                  <p className="text-red-700 text-xs">This destination may not be suitable for your health conditions. Consult your doctor before traveling.</p>
                </div>
              )}

              {destination.isSuitable && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                  <p className="text-emerald-800 text-sm font-medium mb-1">Highly Suitable</p>
                  <p className="text-emerald-700 text-xs">This destination has excellent facilities for your health conditions.</p>
                </div>
              )}

              <button 
                onClick={() => handleViewDetails(destination.id)}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {searchTerm ? 'No destinations match your search' : 'No destinations found'}
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? `No results for "${searchTerm}"` : 'Try adjusting your filters to see more options.'}
          </p>
          <button onClick={() => { setFilter('all'); setSearchTerm(''); }} className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
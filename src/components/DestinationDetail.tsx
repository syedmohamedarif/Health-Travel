import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Wind, Mountain, Accessibility, ArrowLeft, Phone, Globe, Calendar, Users, Heart, Shield } from 'lucide-react';
import { destinations } from '../data/destinations';
import { Destination, UserProfile } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface DestinationDetailProps {
  profile: UserProfile | null;
}

export const DestinationDetail: React.FC<DestinationDetailProps> = ({ profile }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestination = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const found = destinations.find(d => d.id === id);
      setDestination(found || null);
      setLoading(false);
    };

    fetchDestination();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Loading destination details..." />;
  }

  if (!destination) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Destination Not Found</h2>
          <button
            onClick={() => navigate('/destinations')}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Back to Destinations
          </button>
        </div>
      </div>
    );
  }

  const getCompatibilityScore = () => {
    if (!profile) return destination.healthScore;
    
    const userConditionIds = profile.healthConditions.map(c => c.id);
    const isRestricted = userConditionIds.some(conditionId => destination.restrictions.includes(conditionId));
    const isSuitable = userConditionIds.some(conditionId => destination.suitableFor.includes(conditionId));
    
    let score = destination.healthScore;
    if (isSuitable) score += 10;
    if (isRestricted) score -= 20;
    
    return Math.max(0, Math.min(100, score));
  };

  const compatibilityScore = getCompatibilityScore();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button
        onClick={() => navigate('/destinations')}
        className="flex items-center text-emerald-600 hover:text-emerald-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Destinations
      </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="relative h-96">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <h1 className="text-4xl font-bold mb-2">{destination.name}</h1>
            <p className="text-xl opacity-90">{destination.country}</p>
          </div>
          <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg p-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">{compatibilityScore}%</div>
              <div className="text-sm text-gray-600">Compatibility</div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Destination</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{destination.description}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Wind className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-blue-800">Air Quality</div>
                  <div className="text-xs text-blue-600 capitalize">{destination.airQuality}</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Accessibility className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-green-800">Accessibility</div>
                  <div className="text-xs text-green-600 capitalize">{destination.accessibility}</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Mountain className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-purple-800">Altitude</div>
                  <div className="text-xs text-purple-600">{destination.altitude}m</div>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <Heart className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-red-800">Hospitals</div>
                  <div className="text-xs text-red-600">{destination.nearbyHospitals} nearby</div>
                </div>
              </div>

              {profile && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Health Compatibility</h3>
                  {destination.suitableFor.some(condition => profile.healthConditions.some(c => c.id === condition)) && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
                      <h4 className="text-emerald-800 font-medium mb-2">Highly Suitable For You</h4>
                      <p className="text-emerald-700 text-sm">This destination has excellent facilities and conditions for your health profile.</p>
                    </div>
                  )}
                  {destination.restrictions.some(condition => profile.healthConditions.some(c => c.id === condition)) && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                      <h4 className="text-red-800 font-medium mb-2">Health Considerations</h4>
                      <p className="text-red-700 text-sm">Please consult your healthcare provider before traveling to this destination due to your health conditions.</p>
                    </div>
                  )}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What to Expect</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-medium text-gray-900">Best Time to Visit</h4>
                      <p className="text-sm text-gray-600">Year-round destination with {destination.climate} climate</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Users className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-medium text-gray-900">Suitable For</h4>
                      <p className="text-sm text-gray-600">All age groups with proper health considerations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Health Score</span>
                    <span className="font-medium text-emerald-600">{destination.healthScore}/100</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Climate</span>
                    <span className="font-medium capitalize">{destination.climate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Accessibility</span>
                    <span className="font-medium capitalize">{destination.accessibility}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Emergency Contacts</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-red-600" />
                    <div>
                      <div className="font-medium text-gray-900">Emergency</div>
                      <div className="text-sm text-gray-600">108 (India)</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">Tourist Helpline</div>
                      <div className="text-sm text-gray-600">1363</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all">
                  Plan Trip
                </button>
                <button className="w-full bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center justify-center">
                  <Globe className="w-4 h-4 mr-2" />
                  More Info
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
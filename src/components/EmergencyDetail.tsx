import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Phone, MapPin, Clock, AlertTriangle, ArrowLeft, Plus, Shield, Star, Navigation, Users } from 'lucide-react';
import { healthcareProviders } from '../data/healthcareProviders';
import { HealthcareProvider, UserProfile } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface EmergencyDetailProps {
  profile: UserProfile | null;
}

export const EmergencyDetail: React.FC<EmergencyDetailProps> = ({ profile }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [provider, setProvider] = useState<HealthcareProvider | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProvider = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const found = healthcareProviders.find(p => p.id === id);
      setProvider(found || null);
      setLoading(false);
    };

    fetchProvider();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Loading healthcare provider details..." />;
  }

  if (!provider) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <Plus className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Healthcare Provider Not Found</h2>
          <button
            onClick={() => navigate('/emergency')}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Back to Emergency Services
          </button>
        </div>
      </div>
    );
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hospital': return 'text-red-600 bg-red-100';
      case 'clinic': return 'text-blue-600 bg-blue-100';
      case 'pharmacy': return 'text-green-600 bg-green-100';
      case 'diagnostic': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hospital': return Plus;
      case 'clinic': return Shield;
      case 'pharmacy': return Plus;
      case 'diagnostic': return Shield;
      default: return Plus;
    }
  };

  const TypeIcon = getTypeIcon(provider.type);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button
        onClick={() => navigate('/emergency')}
        className="flex items-center text-emerald-600 hover:text-emerald-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Emergency Services
      </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-red-500 to-pink-600 p-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <TypeIcon className="w-8 h-8" />
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(provider.type)} text-white bg-white/20`}>
                  {provider.type.charAt(0).toUpperCase() + provider.type.slice(1)}
                </span>
              </div>
              <h1 className="text-4xl font-bold mb-2">{provider.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span className="text-red-100">{provider.city}, {provider.state}</span>
                </div>
                {provider.emergencyServices && (
                  <span className="bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
                    24/7 Emergency
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-6 h-6 text-yellow-300" />
                <span className="text-3xl font-bold">{provider.rating}</span>
              </div>
              <div className="text-red-100">Patient Rating</div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <Phone className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-red-800">Emergency Contact</div>
                  <div className="text-xs text-red-600">{provider.phone}</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-blue-800">Specialties</div>
                  <div className="text-xs text-blue-600">{provider.specialties.length} services</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-green-800">Insurance</div>
                  <div className="text-xs text-green-600">{provider.insuranceAccepted.length} accepted</div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Medical Specialties</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {provider.specialties.map((specialty, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border-2 text-center ${
                        profile?.healthConditions.some(condition => 
                          specialty.toLowerCase().includes(condition.name.toLowerCase()) ||
                          condition.name.toLowerCase().includes(specialty.toLowerCase())
                        ) ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <span className={`text-sm font-medium ${
                        profile?.healthConditions.some(condition => 
                          specialty.toLowerCase().includes(condition.name.toLowerCase()) ||
                          condition.name.toLowerCase().includes(specialty.toLowerCase())
                        ) ? 'text-emerald-700' : 'text-gray-700'
                      }`}>
                        {specialty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {profile && profile.healthConditions.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Relevance to Your Health</h3>
                  {provider.specialties.some(specialty => 
                    profile.healthConditions.some(condition => 
                      specialty.toLowerCase().includes(condition.name.toLowerCase()) ||
                      condition.name.toLowerCase().includes(specialty.toLowerCase())
                    )
                  ) ? (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <h4 className="text-emerald-800 font-medium mb-2">Highly Relevant</h4>
                      <p className="text-emerald-700 text-sm">This healthcare provider offers specialized services for your health conditions.</p>
                    </div>
                  ) : (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="text-blue-800 font-medium mb-2">General Healthcare</h4>
                      <p className="text-blue-700 text-sm">This provider offers general healthcare services and emergency care.</p>
                    </div>
                  )}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Insurance & Payment</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {provider.insuranceAccepted.map((insurance, idx) => (
                    <div key={idx} className="p-3 bg-blue-50 rounded-lg text-center">
                      <Shield className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <span className="text-xs font-medium text-blue-700">{insurance}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Facility Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {provider.accessibility && (
                    <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                      <Shield className="w-6 h-6 text-green-600" />
                      <div>
                        <h4 className="font-medium text-green-800">Wheelchair Accessible</h4>
                        <p className="text-sm text-green-600">Full accessibility compliance</p>
                      </div>
                    </div>
                  )}
                  {provider.emergencyServices && (
                    <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                      <div>
                        <h4 className="font-medium text-red-800">24/7 Emergency Services</h4>
                        <p className="text-sm text-red-600">Round-the-clock emergency care</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-red-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Phone</div>
                      <a href={`tel:${provider.phone}`} className="text-red-600 hover:text-red-700">
                        {provider.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Address</div>
                      <div className="text-sm text-gray-600">{provider.address}</div>
                      <div className="text-sm text-gray-600">{provider.city}, {provider.state}</div>
                    </div>
                  </div>
                  {provider.emergencyServices && (
                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <div className="font-medium text-gray-900">Emergency Hours</div>
                        <div className="text-sm text-green-600">24/7 Available</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white py-3 rounded-lg font-medium hover:from-red-600 hover:to-pink-700 transform hover:scale-105 transition-all flex items-center justify-center">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </button>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-all flex items-center justify-center">
                    <Navigation className="w-4 h-4 mr-2" />
                    {import.meta.env.VITE_GOOGLE_MAPS_API_KEY && import.meta.env.VITE_GOOGLE_MAPS_API_KEY !== 'your_google_maps_api_key_here' 
                      ? 'Get Directions' 
                      : 'View on Maps'}
                  </button>
                  <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 transition-all">
                    Book Appointment
                  </button>
                </div>
              </div>

              {provider.emergencyServices && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <h3 className="text-lg font-bold text-yellow-800">Emergency Protocol</h3>
                  </div>
                  <div className="text-sm text-yellow-700 space-y-2">
                    <p>• Call ahead if possible</p>
                    <p>• Bring ID and insurance cards</p>
                    <p>• List current medications</p>
                    <p>• Describe symptoms clearly</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
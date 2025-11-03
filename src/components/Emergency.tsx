import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, MapPin, Clock, AlertTriangle, Plus, Search, Star, Shield } from 'lucide-react';
import { UserProfile, EmergencyInfo } from '../types';
import { healthcareProviders } from '../data/healthcareProviders';

interface EmergencyProps {
  profile: UserProfile | null;
}

const emergencyData: EmergencyInfo[] = [
  {
    country: 'India',
    emergencyNumber: '108',
    hospitals: [
      {
        name: 'AIIMS New Delhi',
        address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi',
        phone: '+91 11 2658 8500',
        specialties: ['Emergency Care', 'Cardiology', 'Neurology', 'All Specialties']
      },
      {
        name: 'Apollo Hospitals Chennai',
        address: '21, Greams Lane, Off Greams Road, Chennai',
        phone: '+91 44 2829 3333',
        specialties: ['Emergency Care', 'Cardiology', 'Oncology', 'Transplants']
      },
      {
        name: 'Kokilaben Hospital Mumbai',
        address: 'Rao Saheb Achutrao Patwardhan Marg, Andheri West, Mumbai',
        phone: '+91 22 4269 6969',
        specialties: ['Emergency Care', 'Cardiology', 'Neurology', 'Diabetes Care']
      }
    ],
    pharmacies: [
      {
        name: 'Apollo Pharmacy',
        address: 'Multiple locations across India',
        hours: '24 Hours (Selected locations)'
      },
      {
        name: 'MedPlus Pharmacy',
        address: 'Multiple locations across India',
        hours: '24 Hours'
      }
    ]
  },
  {
    country: 'Indonesia',
    emergencyNumber: '112',
    hospitals: [
      {
        name: 'BIMC Hospital Kuta',
        address: 'Jl. Bypass Ngurah Rai No.100X, Kuta',
        phone: '+62 361 761263',
        specialties: ['Emergency Care', 'Cardiology', 'Internal Medicine']
      },
      {
        name: 'Siloam Hospitals Denpasar',
        address: 'Jl. Sunset Road No.818, Denpasar',
        phone: '+62 361 779900',
        specialties: ['Emergency Care', 'Neurology', 'Orthopedics']
      }
    ],
    pharmacies: [
      {
        name: 'Guardian Pharmacy Kuta',
        address: 'Kuta Beach Walk, Kuta',
        hours: '08:00 - 22:00'
      },
      {
        name: 'Kimia Farma Denpasar',
        address: 'Jl. Gajah Mada, Denpasar',
        hours: '24 Hours'
      }
    ]
  },
  {
    country: 'Singapore',
    emergencyNumber: '995',
    hospitals: [
      {
        name: 'Singapore General Hospital',
        address: 'Outram Road, Singapore 169608',
        phone: '+65 6222 3322',
        specialties: ['Emergency Care', 'Cardiology', 'Endocrinology']
      },
      {
        name: 'National University Hospital',
        address: '5 Lower Kent Ridge Road, Singapore 119074',
        phone: '+65 6779 5555',
        specialties: ['Emergency Care', 'Neurology', 'Internal Medicine']
      }
    ],
    pharmacies: [
      {
        name: 'Guardian Pharmacy Orchard',
        address: '391 Orchard Road, Singapore',
        hours: '10:00 - 22:00'
      },
      {
        name: 'Unity Pharmacy Raffles Place',
        address: '6 Raffles Quay, Singapore',
        hours: '08:30 - 18:30'
      }
    ]
  }
];

export const Emergency: React.FC<EmergencyProps> = ({ profile }) => {
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState(emergencyData[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedType, setSelectedType] = useState('all');

  const filteredHospitals = selectedCountry.hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.specialties.some(specialty => specialty.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredHealthcareProviders = healthcareProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.specialties.some(specialty => specialty.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCity = selectedCity === 'All Cities' || provider.city === selectedCity;
    const matchesType = selectedType === 'all' || provider.type === selectedType;
    
    return matchesSearch && matchesCity && matchesType;
  });

  const cities = ['All Cities', ...Array.from(new Set(healthcareProviders.map(p => p.city)))];

  const handleViewDetails = (providerId: string) => {
    navigate(`/emergency/${providerId}`);
  };

  const getHealthConditionColor = (condition: string) => {
    switch (condition) {
      case 'asthma': return 'text-blue-600 bg-blue-100';
      case 'heart-disease': return 'text-red-600 bg-red-100';
      case 'diabetes': return 'text-purple-600 bg-purple-100';
      case 'mobility-impairment': return 'text-green-600 bg-green-100';
      case 'epilepsy': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Emergency Assistance & Healthcare</h1>
        <p className="text-gray-600">Quick access to emergency contacts and comprehensive healthcare facilities across India</p>
      </div>

      {profile && profile.healthConditions.length > 0 && (
        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="w-8 h-8 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Your Health Alert</h3>
              <p className="text-red-100 mb-4">Please inform medical staff about your health conditions:</p>
              <div className="flex flex-wrap gap-2">
                {profile.healthConditions.map((condition) => (
                  <span
                    key={condition.id}
                    className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {condition.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Number Card */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">India Emergency Number</h3>
            <p className="text-red-100">Call immediately for life-threatening emergencies</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">108</div>
            <div className="text-red-100 text-sm">24/7 Available</div>
          </div>
        </div>
        <div className="mt-6 flex space-x-4">
          <a
            href="tel:108"
            className="inline-flex items-center bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <Phone className="w-5 h-5 mr-2" />
            Call 108
          </a>
          <a
            href="tel:102"
            className="inline-flex items-center bg-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors"
          >
            <Phone className="w-5 h-5 mr-2" />
            Ambulance 102
          </a>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Find Healthcare Providers</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search hospitals, specialties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="all">All Types</option>
              <option value="hospital">Hospitals</option>
              <option value="clinic">Clinics</option>
              <option value="pharmacy">Pharmacies</option>
              <option value="diagnostic">Diagnostic Centers</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCity('All Cities');
                setSelectedType('all');
              }}
              className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Healthcare Providers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredHealthcareProviders.map((provider) => (
          <div key={provider.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  {provider.type === 'hospital' && <Plus className="w-5 h-5 text-red-500 mr-2" />}
                  {provider.type === 'pharmacy' && <Plus className="w-5 h-5 text-green-500 mr-2" />}
                  {provider.type === 'diagnostic' && <Shield className="w-5 h-5 text-blue-500 mr-2" />}
                  {provider.type === 'clinic' && <Plus className="w-5 h-5 text-purple-500 mr-2" />}
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    provider.type === 'hospital' ? 'bg-red-100 text-red-700' :
                    provider.type === 'pharmacy' ? 'bg-green-100 text-green-700' :
                    provider.type === 'diagnostic' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {provider.type.charAt(0).toUpperCase() + provider.type.slice(1)}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">{provider.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{provider.city}, {provider.state}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center mb-1">
                  <Star className="w-4 h-4 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">{provider.rating}</span>
                </div>
                {provider.emergencyServices && (
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">24/7</span>
                )}
              </div>
            </div>

            <div className="flex items-start mb-3">
              <MapPin className="w-4 h-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
              <span className="text-sm text-gray-600">{provider.address}</span>
            </div>

            <div className="flex items-center mb-4">
              <Phone className="w-4 h-4 text-gray-400 mr-2" />
              <a href={`tel:${provider.phone}`} className="text-sm text-emerald-600 hover:text-emerald-700">
                {provider.phone}
              </a>
            </div>

            <div className="space-y-2 mb-4">
              <p className="text-xs text-gray-500 font-medium">Specialties:</p>
              <div className="flex flex-wrap gap-1">
                {provider.specialties.slice(0, 3).map((specialty, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
                {provider.specialties.length > 3 && (
                  <span className="text-xs text-gray-500">+{provider.specialties.length - 3} more</span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {provider.accessibility && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Accessible</span>
                )}
                {provider.emergencyServices && (
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">Emergency</span>
                )}
              </div>
              <button 
                onClick={() => handleViewDetails(provider.id)}
                className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredHealthcareProviders.length === 0 && (
        <div className="text-center py-12">
          <Plus className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No healthcare providers found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
        </div>
      )}

      {/* International Emergency Info */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">International Emergency Numbers</h3>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Country Selector */}
          <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-emerald-600" />
            Select International Destination
          </h3>
          <div className="space-y-2">
            {emergencyData.slice(1).map((country) => (
              <button
                key={country.country}
                onClick={() => setSelectedCountry(country)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  selectedCountry.country === country.country
                    ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {country.country}
              </button>
            ))}
          </div>
        </div>

          {/* International Emergency Contacts */}
          <div className="lg:col-span-3 space-y-6">
            {selectedCountry.country !== 'India' && (
              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                  <h4 className="text-xl font-bold mb-2">{selectedCountry.country} Emergency</h4>
                <p className="text-red-100">Call immediately for life-threatening emergencies</p>
              </div>
              <div className="text-right">
                  <div className="text-3xl font-bold">{selectedCountry.emergencyNumber}</div>
                <div className="text-red-100 text-sm">24/7 Available</div>
              </div>
            </div>
              <div className="mt-4">
              <a
                href={`tel:${selectedCountry.emergencyNumber}`}
                  className="inline-flex items-center bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </div>
          </div>
            )}

            {/* International Hospitals */}
            {selectedCountry.country !== 'India' && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Plus className="w-5 h-5 mr-2 text-blue-600" />
                  {selectedCountry.country} Hospitals
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredHospitals.map((hospital, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <h5 className="font-semibold text-gray-900 mb-2">{hospital.name}</h5>
                  <div className="flex items-start mb-3">
                    <MapPin className="w-4 h-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{hospital.address}</span>
                  </div>
                  <div className="flex items-center mb-4">
                    <Phone className="w-4 h-4 text-gray-400 mr-2" />
                    <a href={`tel:${hospital.phone}`} className="text-sm text-emerald-600 hover:text-emerald-700">
                      {hospital.phone}
                    </a>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 font-medium">Specialties:</p>
                    <div className="flex flex-wrap gap-1">
                      {hospital.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
              </div>
            )}

            {/* International Pharmacies */}
            {selectedCountry.country !== 'India' && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Plus className="w-5 h-5 mr-2 text-green-600" />
                  {selectedCountry.country} Pharmacies
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedCountry.pharmacies.map((pharmacy, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <h5 className="font-semibold text-gray-900 mb-2">{pharmacy.name}</h5>
                  <div className="flex items-start mb-3">
                    <MapPin className="w-4 h-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{pharmacy.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-600">{pharmacy.hours}</span>
                  </div>
                </div>
              ))}
            </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
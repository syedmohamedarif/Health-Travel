import React, { useState } from 'react';
import { User, Heart, Settings, CheckCircle2, AlertCircle, Save, Loader2 } from 'lucide-react';
import { healthConditions } from '../data/healthConditions';
import { UserProfile } from '../types';
import { useAsyncAction } from '../hooks/useApi';
import { ApiService } from '../services/api';

interface HealthProfileProps {
  profile: UserProfile | null;
  onProfileUpdate: (profile: UserProfile) => void;
}

export const HealthProfile: React.FC<HealthProfileProps> = ({ profile, onProfileUpdate }) => {
  const [isEditing, setIsEditing] = useState(!profile);
  const { execute: saveProfile, loading: saving } = useAsyncAction(ApiService.saveUserProfile);
  
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    age: profile?.age || '',
    gender: profile?.gender || '',
    nationality: profile?.nationality || '',
    selectedConditions: profile?.healthConditions.map(c => c.id) || [],
    travelType: profile?.preferences.travelType || 'mixed',
    activityLevel: profile?.preferences.activityLevel || 'moderate',
    climate: profile?.preferences.climate || 'any',
    budget: profile?.preferences.budget || 'medium',
    dietaryNeeds: profile?.preferences.dietaryNeeds?.join(', ') || ''
  });

  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.age || parseInt(formData.age) < 1 || parseInt(formData.age) > 120) {
      errors.age = 'Please enter a valid age between 1 and 120';
    }
    if (!formData.gender) errors.gender = 'Gender is required';
    if (!formData.nationality.trim()) errors.nationality = 'Nationality is required';
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConditionToggle = (conditionId: string) => {
    if (!isEditing) return;
    
    setFormData(prev => ({
      ...prev,
      selectedConditions: prev.selectedConditions.includes(conditionId)
        ? prev.selectedConditions.filter(id => id !== conditionId)
        : [...prev.selectedConditions, conditionId]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const newProfile: UserProfile = {
      id: profile?.id || 'user-1',
      name: formData.name,
      age: parseInt(formData.age),
      gender: formData.gender,
      nationality: formData.nationality,
      healthConditions: healthConditions.filter(c => formData.selectedConditions.includes(c.id)),
      preferences: {
        travelType: formData.travelType as any,
        activityLevel: formData.activityLevel as any,
        climate: formData.climate as any,
        budget: formData.budget as any,
        dietaryNeeds: formData.dietaryNeeds.split(',').map(s => s.trim()).filter(Boolean)
      }
    };
    
    const savedProfile = await saveProfile(newProfile);
    if (savedProfile) {
      onProfileUpdate(savedProfile);
      setIsEditing(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    if (profile) {
      // Reset form to original values
      setFormData({
        name: profile.name,
        age: profile.age.toString(),
        gender: profile.gender,
        nationality: profile.nationality,
        selectedConditions: profile.healthConditions.map(c => c.id),
        travelType: profile.preferences.travelType,
        activityLevel: profile.preferences.activityLevel,
        climate: profile.preferences.climate,
        budget: profile.preferences.budget,
        dietaryNeeds: profile.preferences.dietaryNeeds.join(', ')
      });
      setIsEditing(false);
      setValidationErrors({});
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 to-blue-600 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Health Profile</h2>
                <p className="text-emerald-100">
                  {isEditing ? 'Customize your travel recommendations' : 'Your health and travel preferences'}
                </p>
              </div>
            </div>
            {profile && !isEditing && (
              <button
                onClick={handleEdit}
                className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <User className="w-5 h-5 mr-2 text-emerald-600" />
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  } ${validationErrors.name ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={!isEditing}
                  required
                />
                {validationErrors.name && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  } ${validationErrors.age ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={!isEditing}
                  required
                />
                {validationErrors.age && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.age}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value }))}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  } ${validationErrors.gender ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={!isEditing}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
                {validationErrors.gender && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.gender}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nationality</label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => setFormData(prev => ({ ...prev, nationality: e.target.value }))}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  } ${validationErrors.nationality ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={!isEditing}
                  placeholder="e.g., American, Canadian"
                  required
                />
                {validationErrors.nationality && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.nationality}</p>
                )}
              </div>
            </div>
          </div>

          {/* Health Conditions */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-red-500" />
              Health Conditions
            </h3>
            <p className="text-sm text-gray-600">
              {isEditing ? 'Select any health conditions that may affect your travel plans:' : 'Your current health conditions:'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {healthConditions.map((condition) => (
                <div
                  key={condition.id}
                  onClick={() => handleConditionToggle(condition.id)}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    isEditing ? 'cursor-pointer' : 'cursor-default'
                  } ${
                    formData.selectedConditions.includes(condition.id)
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-gray-300'
                  } ${!isEditing ? 'opacity-75' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{condition.name}</h4>
                      <div className="flex items-center mt-2">
                        <AlertCircle className={`w-4 h-4 mr-1 ${
                          condition.severity === 'high' ? 'text-red-500' :
                          condition.severity === 'medium' ? 'text-yellow-500' : 'text-green-500'
                        }`} />
                        <span className="text-xs text-gray-600 capitalize">{condition.severity} severity</span>
                      </div>
                    </div>
                    {formData.selectedConditions.includes(condition.id) && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Travel Preferences */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Settings className="w-5 h-5 mr-2 text-blue-500" />
              Travel Preferences
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Travel Type</label>
                <select
                  value={formData.travelType}
                  onChange={(e) => setFormData(prev => ({ ...prev, travelType: e.target.value }))}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                  disabled={!isEditing}
                >
                  <option value="nature">Nature & Outdoors</option>
                  <option value="city">City & Culture</option>
                  <option value="mixed">Mixed Experience</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => setFormData(prev => ({ ...prev, activityLevel: e.target.value }))}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                  disabled={!isEditing}
                >
                  <option value="relaxation">Relaxation</option>
                  <option value="moderate">Moderate Activity</option>
                  <option value="adventure">High Adventure</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Climate</label>
                <select
                  value={formData.climate}
                  onChange={(e) => setFormData(prev => ({ ...prev, climate: e.target.value }))}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                  disabled={!isEditing}
                >
                  <option value="any">Any Climate</option>
                  <option value="tropical">Tropical</option>
                  <option value="temperate">Temperate</option>
                  <option value="cold">Cold</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                  disabled={!isEditing}
                >
                  <option value="low">Budget Friendly</option>
                  <option value="medium">Mid-Range</option>
                  <option value="high">Luxury</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Needs</label>
              <input
                type="text"
                value={formData.dietaryNeeds}
                onChange={(e) => setFormData(prev => ({ ...prev, dietaryNeeds: e.target.value }))}
                className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  !isEditing ? 'bg-gray-50 cursor-not-allowed' : ''
                }`}
                disabled={!isEditing}
                placeholder="e.g., Gluten-free, Vegan, Low-sodium"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            {isEditing && profile && (
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-all"
                disabled={saving}
              >
                Cancel
              </button>
            )}
            {isEditing && (
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-medium rounded-lg hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              disabled={saving}
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Profile
                </>
              )}
            </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
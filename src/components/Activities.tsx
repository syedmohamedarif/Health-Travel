import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity as ActivityIcon, Clock, TrendingUp, CheckCircle, AlertTriangle, Filter, Search, BookOpen, Star } from 'lucide-react';
import { activities } from '../data/activities';
import { UserProfile } from '../types';
import { useApi } from '../hooks/useApi';
import { ApiService } from '../services/api';
import { LoadingSpinner } from './LoadingSpinner';

interface ActivitiesProps {
  profile: UserProfile | null;
}

export const Activities: React.FC<ActivitiesProps> = ({ profile }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  
  const { data: activitiesData, loading } = useApi(
    () => ApiService.getActivities(),
    []
  );

  const filteredActivities = useMemo(() => {
    if (!profile || !activitiesData) return activitiesData || [];

    return activitiesData.map(activity => {
      const userConditionIds = profile.healthConditions.map(c => c.id);
      const isRestricted = userConditionIds.some(conditionId => activity.restrictions.includes(conditionId));
      const isSuitable = userConditionIds.some(conditionId => activity.suitableFor.includes(conditionId));
      
      let suitabilityScore = 50;
      if (isSuitable) suitabilityScore += 30;
      if (isRestricted) suitabilityScore -= 40;
      
      // Match activity level preferences
      if (profile.preferences.activityLevel === 'relaxation' && activity.physicalDemand === 'low') {
        suitabilityScore += 20;
      } else if (profile.preferences.activityLevel === 'adventure' && activity.physicalDemand === 'high') {
        suitabilityScore += 15;
      } else if (profile.preferences.activityLevel === 'moderate' && activity.physicalDemand === 'medium') {
        suitabilityScore += 10;
      }

      return {
        ...activity,
        isRestricted,
        isSuitable,
        suitabilityScore: Math.max(0, Math.min(100, suitabilityScore))
      };
    }).filter(activity => {
      // Search filter
      const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           activity.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;
      
      // Category filter
      if (filter === 'suitable') return activity.isSuitable && !activity.isRestricted;
      if (filter === 'safe') return !activity.isRestricted;
      if (filter === 'low-risk') return activity.riskLevel === 'low';
      if (filter === 'low-impact') return activity.physicalDemand === 'low';
      if (filter === 'wellness') return activity.name.toLowerCase().includes('spa') || activity.name.toLowerCase().includes('yoga') || activity.name.toLowerCase().includes('meditation');
      if (filter === 'restricted') return activity.isRestricted;
      return true;
    }).sort((a, b) => b.suitabilityScore - a.suitabilityScore);
  }, [profile, filter, searchTerm, activitiesData]);

  const handleLearnMore = (activityId: string) => {
    navigate(`/activities/${activityId}`);
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPhysicalDemandColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-blue-600 bg-blue-100';
      case 'medium': return 'text-purple-600 bg-purple-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <ActivityIcon className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Discover Safe Activities</h2>
          <p className="text-gray-600 mb-8">Create your health profile to get personalized activity recommendations</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner text="Loading activities..." />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Health-Safe Activities</h1>
        <p className="text-gray-600 mb-6">Activities tailored to your health conditions and fitness level</p>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search activities..."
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
                <option value="all">All Activities</option>
                <option value="suitable">Highly Suitable</option>
                <option value="safe">Safe Options</option>
                <option value="low-risk">Low Risk</option>
                <option value="low-impact">Low Impact</option>
                <option value="wellness">Wellness & Spa</option>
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
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center ${
              filter === 'all' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4 mr-2" />
            All Activities
          </button>
          <button
            onClick={() => setFilter('wellness')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'wellness' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Star className="w-4 h-4 mr-2" />
            Wellness & Spa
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
            onClick={() => setFilter('low-risk')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'low-risk' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Low Risk
          </button>
          <button
            onClick={() => setFilter('low-impact')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'low-impact' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Low Impact
          </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredActivities.map((activity) => (
          <div
            key={activity.id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.name}</h3>
                  <div className="flex items-center space-x-2 mb-3">
                    {activity.isRestricted ? (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Restricted
                      </span>
                    ) : activity.isSuitable ? (
                      <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Suitable
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-600">{activity.suitabilityScore}%</div>
                  <div className="text-xs text-gray-500">Suitability</div>
                </div>
              </div>

              <p className="text-gray-700 text-sm mb-6 line-clamp-3">{activity.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    <span className={`text-xs px-2 py-1 rounded-full ${getRiskLevelColor(activity.riskLevel)}`}>
                      {activity.riskLevel} risk
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-purple-500" />
                    <span className={`text-xs px-2 py-1 rounded-full ${getPhysicalDemandColor(activity.physicalDemand)}`}>
                      {activity.physicalDemand} intensity
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="text-xs text-gray-600">{activity.duration}</span>
                </div>
              </div>

              {activity.isRestricted && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                  <p className="text-red-800 text-sm font-medium mb-1">Health Restriction</p>
                  <p className="text-red-700 text-xs">This activity may not be suitable for your health conditions. Please consult your healthcare provider.</p>
                </div>
              )}

              {activity.isSuitable && !activity.isRestricted && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                  <p className="text-emerald-800 text-sm font-medium mb-1">Recommended for You</p>
                  <p className="text-emerald-700 text-xs">This activity is well-suited for your health profile and preferences.</p>
                </div>
              )}

              <button 
                onClick={() => handleLearnMore(activity.id)}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-12">
          <ActivityIcon className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {searchTerm ? 'No activities match your search' : 'No activities found'}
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
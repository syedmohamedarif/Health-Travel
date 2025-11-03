import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Activity as ActivityIcon, Clock, TrendingUp, AlertTriangle, ArrowLeft, CheckCircle, Users, MapPin, Calendar, Star } from 'lucide-react';
import { activities } from '../data/activities';
import { Activity, UserProfile } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface ActivityDetailProps {
  profile: UserProfile | null;
}

export const ActivityDetail: React.FC<ActivityDetailProps> = ({ profile }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivity = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const found = activities.find(a => a.id === id);
      setActivity(found || null);
      setLoading(false);
    };

    fetchActivity();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Loading activity details..." />;
  }

  if (!activity) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <ActivityIcon className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Activity Not Found</h2>
          <button
            onClick={() => navigate('/activities')}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Back to Activities
          </button>
        </div>
      </div>
    );
  }

  const getSuitabilityScore = () => {
    if (!profile) return 75;
    
    const userConditionIds = profile.healthConditions.map(c => c.id);
    const isRestricted = userConditionIds.some(conditionId => activity.restrictions.includes(conditionId));
    const isSuitable = userConditionIds.some(conditionId => activity.suitableFor.includes(conditionId));
    
    let score = 50;
    if (isSuitable) score += 30;
    if (isRestricted) score -= 40;
    
    return Math.max(0, Math.min(100, score));
  };

  const suitabilityScore = getSuitabilityScore();
  const isRestricted = profile ? profile.healthConditions.some(c => activity.restrictions.includes(c.id)) : false;
  const isSuitable = profile ? profile.healthConditions.some(c => activity.suitableFor.includes(c.id)) : false;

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

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button
        onClick={() => navigate('/activities')}
        className="flex items-center text-emerald-600 hover:text-emerald-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Activities
      </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 to-blue-600 p-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">{activity.name}</h1>
              <p className="text-emerald-100 text-lg mb-4">{activity.description}</p>
              <div className="flex items-center space-x-4">
                {isRestricted ? (
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Restricted for You
                  </span>
                ) : isSuitable ? (
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Highly Suitable
                  </span>
                ) : (
                  <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    General Activity
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{suitabilityScore}%</div>
              <div className="text-emerald-100">Suitability Score</div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <AlertTriangle className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-orange-800">Risk Level</div>
                  <span className={`text-xs px-2 py-1 rounded-full ${getRiskLevelColor(activity.riskLevel)}`}>
                    {activity.riskLevel}
                  </span>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-purple-800">Physical Demand</div>
                  <span className={`text-xs px-2 py-1 rounded-full ${getPhysicalDemandColor(activity.physicalDemand)}`}>
                    {activity.physicalDemand}
                  </span>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-blue-800">Duration</div>
                  <div className="text-xs text-blue-600">{activity.duration}</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-green-800">Group Size</div>
                  <div className="text-xs text-green-600">Any size</div>
                </div>
              </div>

              {profile && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Health Compatibility</h3>
                  {isSuitable && !isRestricted && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
                      <h4 className="text-emerald-800 font-medium mb-2">Recommended for You</h4>
                      <p className="text-emerald-700 text-sm">This activity is well-suited for your health profile and can provide therapeutic benefits.</p>
                    </div>
                  )}
                  {isRestricted && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                      <h4 className="text-red-800 font-medium mb-2">Health Restriction</h4>
                      <p className="text-red-700 text-sm">This activity may not be suitable for your health conditions. Please consult your healthcare provider before participating.</p>
                    </div>
                  )}
                  
                  {activity.suitableFor.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Suitable for conditions:</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.suitableFor.map((condition, idx) => (
                          <span key={idx} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                            {condition.replace('-', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {activity.restrictions.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Not recommended for:</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.restrictions.map((restriction, idx) => (
                          <span key={idx} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                            {restriction.replace('-', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What to Expect</h3>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    This activity offers a unique experience designed with health and safety in mind. 
                    Our trained professionals ensure that all participants can enjoy the activity within their comfort zone.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <span>Professional guidance and supervision</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <span>Safety equipment provided</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <span>Flexible participation based on ability</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <span>Emergency medical support available</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Duration</span>
                    <span className="font-medium">{activity.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Risk Level</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getRiskLevelColor(activity.riskLevel)}`}>
                      {activity.riskLevel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Physical Demand</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getPhysicalDemandColor(activity.physicalDemand)}`}>
                      {activity.physicalDemand}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">Available Daily</div>
                      <div className="text-sm text-gray-600">9:00 AM - 6:00 PM</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="font-medium text-gray-900">Multiple Locations</div>
                      <div className="text-sm text-gray-600">India-wide availability</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-4 h-4 text-yellow-600" />
                    <div>
                      <div className="font-medium text-gray-900">Highly Rated</div>
                      <div className="text-sm text-gray-600">4.8/5 customer rating</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-emerald-600 hover:to-blue-700 transform hover:scale-105 transition-all">
                  Book Activity
                </button>
                <button className="w-full bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-all">
                  Contact Provider
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
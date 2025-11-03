import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { HealthProfile } from './components/HealthProfile';
import { Destinations } from './components/Destinations';
import { DestinationDetail } from './components/DestinationDetail';
import { Activities } from './components/Activities';
import { ActivityDetail } from './components/ActivityDetail';
import { Restaurants } from './components/Restaurants';
import { RestaurantDetail } from './components/RestaurantDetail';
import { Emergency } from './components/Emergency';
import { EmergencyDetail } from './components/EmergencyDetail';
import { Assistant } from './components/Assistant';
import { UserProfile } from './types';

function App() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
          <Header />
          <main className="py-8">
            <Routes>
              <Route path="/" element={<Dashboard profile={userProfile} />} />
              <Route path="/profile" element={<HealthProfile profile={userProfile} onProfileUpdate={setUserProfile} />} />
              <Route path="/destinations" element={<Destinations profile={userProfile} />} />
              <Route path="/destinations/:id" element={<DestinationDetail profile={userProfile} />} />
              <Route path="/activities" element={<Activities profile={userProfile} />} />
              <Route path="/activities/:id" element={<ActivityDetail profile={userProfile} />} />
              <Route path="/restaurants" element={<Restaurants profile={userProfile} />} />
              <Route path="/restaurants/:id" element={<RestaurantDetail profile={userProfile} />} />
              <Route path="/emergency" element={<Emergency profile={userProfile} />} />
              <Route path="/emergency/:id" element={<EmergencyDetail profile={userProfile} />} />
              <Route path="/assistant" element={<Assistant profile={userProfile} />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
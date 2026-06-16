import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { AdmissionsScreen } from './screens/AdmissionsScreen';
import { CommunityScreen } from './screens/CommunityScreen';
import { CoursesScreen } from './screens/CoursesScreen';
import { DonationScreen } from './screens/DonationScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { TabType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={setActiveTab} />;
      case 'admissions':
        return <AdmissionsScreen />;
      case 'courses':
        return <CoursesScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'donations':
        return <DonationScreen />;
      default:
        return <HomeScreen onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-gray-900">
      <Header />
      <main>
        {renderScreen()}
      </main>
      <Navigation activeTab={activeTab} onChangeTab={setActiveTab} />
    </div>
  );
}

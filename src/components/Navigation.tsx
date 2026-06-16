import { Book, GraduationCap, Home, User, Users } from 'lucide-react';
import React from 'react';
import { TabType } from '../types';

interface NavigationProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onChangeTab }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'admissions', label: 'Apply', icon: GraduationCap },
    { id: 'courses', label: 'Study', icon: Book },
    { id: 'community', label: 'Connect', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 pb-[calc(env(safe-area-inset-bottom)+8px)] pt-2 shadow-[0_-4px_24px_rgba(0,0,0,0.02)]">
      <div className="flex justify-between items-center max-w-md mx-auto px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (activeTab === 'donations' && item.id === 'home');
          
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id as TabType)}
              className="flex flex-col items-center justify-center w-[60px] gap-1 transition-all"
            >
              <div className={`relative flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 ${isActive ? 'bg-primary/10' : ''}`}>
                 <Icon 
                   className={`w-5 h-5 transition-colors ${isActive ? 'text-primary' : 'text-gray-400'}`} 
                   strokeWidth={isActive ? 2.5 : 2} 
                   fill={isActive ? 'currentColor' : 'none'}
                   fillOpacity={isActive ? 0.2 : 0}
                 />
              </div>
              <span className={`text-[10px] tracking-wide transition-colors ${isActive ? 'font-bold text-primary' : 'font-medium text-gray-500'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

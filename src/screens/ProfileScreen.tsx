import { Lock, Mail, BookOpen, Clock, Settings, LogOut, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';

export const ProfileScreen: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto w-full px-5 pt-12 pb-24 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="w-16 h-16 bg-primary/5 rounded-[18px] flex items-center justify-center text-primary mb-6 shadow-sm border border-primary/10">
          <Lock className="w-7 h-7" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-gray-900 mb-1">Student Portal</h2>
        <p className="text-gray-500 text-xs text-center mb-8 px-4">Login to access your dashboard, attendance, and resources.</p>
        
        <div className="w-full space-y-4">
          <div>
            <input 
              type="text" 
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm"
              placeholder="Student ID / Email"
            />
          </div>
          <div>
            <input 
              type="password" 
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm"
              placeholder="Password"
            />
          </div>
          <div className="flex justify-end pb-2">
            <button className="text-xs text-primary font-bold">Forgot Password?</button>
          </div>
          <button 
            onClick={() => setIsLoggedIn(true)}
            className="w-full py-4 bg-accent active:scale-95 text-primary font-bold rounded-[16px] shadow-sm transition-transform"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto w-full px-4 pt-4 pb-24 space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white rounded-[24px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-[18px] flex items-center justify-center text-accent text-xl font-bold font-serif shadow-sm">
          FA
        </div>
        <div className="flex-1">
          <h2 className="font-bold text-lg text-gray-900 leading-tight">Faisal Ali</h2>
          <p className="text-[11px] text-gray-500 mb-1.5">Law Degree Program • Year 2</p>
          <div className="inline-flex px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold rounded uppercase tracking-wide">
            Active Student
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <section>
        <h3 className="font-bold text-sm text-gray-900 mb-3 px-1">Academy Dashboard</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Notices', icon: Mail, value: '3', sub: 'Unread', color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Attendance', icon: Clock, value: '94%', sub: 'Avg', color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Resources', icon: BookOpen, value: '12', sub: 'Files', color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Settings', icon: Settings, value: 'Account', sub: 'Hub', color: 'text-gray-600', bg: 'bg-gray-100' },
          ].map((item, i) => (
            <button key={i} className="bg-white p-4 rounded-[20px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col items-start gap-4 active:scale-95 transition-transform">
              <div className="flex justify-between items-start w-full">
                 <div className={`w-9 h-9 rounded-[10px] ${item.bg} flex items-center justify-center ${item.color}`}>
                   <item.icon className="w-4 h-4" />
                 </div>
                 <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
              <div className="text-left">
                <span className="block text-xl font-bold text-gray-900 leading-none mb-1">{item.value}</span>
                <span className="block text-[11px] font-medium text-gray-500">{item.sub} {item.label}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <button 
        onClick={() => setIsLoggedIn(false)}
        className="w-full py-4 mt-4 bg-white border border-gray-200 text-gray-500 font-bold rounded-[16px] shadow-sm hover:text-red-600 hover:border-red-100 transition-colors flex items-center justify-center gap-2 active:scale-95 text-sm"
      >
        <LogOut className="w-4 h-4" /> Log out
      </button>
    </div>
  );
};

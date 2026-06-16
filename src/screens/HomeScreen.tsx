import { Clock, BookOpen, Library, Compass, Activity, MapPin, Calendar, HeartHandshake, ArrowRight, ArrowUpRight } from 'lucide-react';
import React from 'react';
import { TabType } from '../types';

interface HomeScreenProps {
  onNavigate: (tab: TabType) => void;
}

const utilities = [
  { id: 'prayer', name: 'Prayer Times', icon: Clock },
  { id: 'quran', name: 'Quran', icon: BookOpen },
  { id: 'hadith', name: 'Hadith', icon: Library },
  { id: 'qibla', name: 'Qibla', icon: Compass },
  { id: 'tasbeeh', name: 'Tasbeeh', icon: Activity },
  { id: 'masjid', name: 'Nearby Masjid', icon: MapPin },
  { id: 'calendar', name: 'Calendar', icon: Calendar },
  { id: 'duas', name: 'Daily Duas', icon: HeartHandshake },
];

const reasons = [
  { title: 'Islamic Studies', desc: 'Core authentic curriculum', bg: 'bg-teal-50', text: 'text-teal-700' },
  { title: 'Law Degree', desc: 'Accredited LLB program', bg: 'bg-blue-50', text: 'text-blue-700' },
  { title: 'Scholarships', desc: 'Financial aid available', bg: 'bg-amber-50', text: 'text-amber-700' },
  { title: 'Hostel Facilities', desc: 'Comfortable student living', bg: 'bg-purple-50', text: 'text-purple-700' },
  { title: 'Career Path', desc: 'Global networking', bg: 'bg-indigo-50', text: 'text-indigo-700' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-24 max-w-md mx-auto w-full px-4">
      {/* Compact Welcome Card */}
      <section className="bg-primary text-white rounded-2xl p-4 shadow-md relative overflow-hidden mb-5 flex flex-col justify-between" style={{ minHeight: '140px' }}>
        <div className="absolute inset-0 bg-islamic-pattern opacity-30"></div>
        <div className="relative z-10 flex justify-between items-start">
           <div>
             <h2 className="font-serif text-xl font-bold mb-1">Welcome to Ilmi Connect</h2>
             <p className="text-primary-100 text-[11px] max-w-[210px] leading-snug">A global platform connecting students, Islamic learning, community engagement, and educational opportunities.</p>
           </div>
           <span className="px-2 py-1 bg-white/20 text-accent text-[10px] font-bold rounded flex items-center backdrop-blur-sm uppercase tracking-wide shrink-0 ml-2">
             Admissions 2026
           </span>
        </div>
        <div className="relative z-10 mt-4">
           <button 
             onClick={() => onNavigate('admissions')}
             className="bg-accent text-primary text-sm font-bold px-4 py-2 rounded-lg shadow-sm w-max flex items-center gap-1.5 active:scale-95 transition-transform"
           >
             Apply Now <ArrowRight className="w-3.5 h-3.5" />
           </button>
        </div>
      </section>

      {/* Quick Islamic Tools Grid */}
      <section className="mb-6">
        <h3 className="font-bold text-gray-900 mb-3 px-1 text-sm flex justify-between items-end">
          Quick Tools
          <span className="text-[10px] text-gray-400 font-normal">Dubai, UAE</span>
        </h3>
        <div className="grid grid-cols-4 gap-y-4 gap-x-3 bg-white p-4 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100/50">
          {utilities.map((util) => {
            const Icon = util.icon;
            return (
              <button key={util.id} className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
                <div className="w-[52px] h-[52px] bg-primary rounded-[14px] flex items-center justify-center text-secondary shadow-[0_4px_10px_rgba(15,45,82,0.15)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                  <Icon className="w-6 h-6 relative z-10" strokeWidth={1.75} />
                </div>
                <span className="text-[10px] font-medium text-center text-gray-700 leading-tight w-full">
                  {util.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Admissions Card */}
      <section className="mb-6">
        <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 p-4">
           <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-[14px] bg-gradient-to-br from-secondary to-teal-700 flex items-center justify-center shrink-0 shadow-sm text-white">
                 <BookOpen className="w-7 h-7" />
              </div>
              <div>
                 <h3 className="font-bold text-gray-900 leading-tight mb-1 text-[15px]">Become an Islamic Scholar + Earn a Law Degree</h3>
                 <p className="text-xs text-gray-500 line-clamp-2">Dual curriculum designed for the modern world.</p>
              </div>
           </div>
           <div className="flex gap-2">
              <button 
                onClick={() => onNavigate('admissions')}
                className="flex-1 bg-primary text-white text-sm font-semibold py-2.5 rounded-xl shadow-sm active:scale-95 transition-transform"
              >
                Apply Now
              </button>
              <button 
                onClick={() => onNavigate('courses')}
                className="flex-1 bg-surface text-primary border border-gray-200 text-sm font-semibold py-2.5 rounded-xl active:scale-95 transition-transform"
              >
                Learn More
              </button>
           </div>
        </div>
      </section>

      {/* Why Choose Us - Horizontal Carousel */}
      <section className="mb-2">
        <h3 className="font-bold text-gray-900 mb-3 px-1 text-sm">Why Choose Us</h3>
        <div className="flex overflow-x-auto gap-3 pb-4 snap-x snap-mandatory hide-scrollbar -mx-4 px-4">
           {reasons.map((reason, idx) => (
             <div key={idx} className={`${reason.bg} rounded-2xl p-4 shrink-0 w-40 snap-start shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-white`}>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mb-3 shadow-sm">
                   <ArrowUpRight className={`w-4 h-4 ${reason.text}`} />
                </div>
                <h4 className={`font-bold text-sm mb-1 ${reason.text}`}>{reason.title}</h4>
                <p className="text-[11px] text-gray-600 leading-tight">{reason.desc}</p>
             </div>
           ))}
        </div>
      </section>

    </div>
  );
};


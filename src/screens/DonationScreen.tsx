import { Heart, Landmark, GraduationCap, Building2, ChevronRight } from 'lucide-react';
import React from 'react';

export const DonationScreen: React.FC = () => {
  return (
    <div className="max-w-md mx-auto w-full px-4 pt-4 pb-24 space-y-6">
      <div className="text-center space-y-2 pb-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-50 text-secondary mb-1">
          <Heart className="w-6 h-6" fill="currentColor" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-gray-900">Support Our Mission</h2>
        <p className="text-gray-500 text-xs px-4">
          Your contributions help nurture the next generation of scholars.
        </p>
      </div>

      {/* Impact Stats */}
      <div className="bg-primary text-white rounded-[24px] p-5 shadow-md">
        <h3 className="font-bold text-center mb-5 opacity-90 text-[11px] tracking-widest uppercase">Community Impact 2025</h3>
        <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-center">
          <div>
            <div className="text-3xl font-serif font-bold text-accent mb-0.5">150+</div>
            <div className="text-[10px] text-primary-100">Scholarships Awarded</div>
          </div>
          <div>
            <div className="text-3xl font-serif font-bold text-accent mb-0.5">500k</div>
            <div className="text-[10px] text-primary-100">Meals Provided</div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm text-gray-900 px-1">Donation Causes</h3>
        
        <div className="space-y-3">
          {[
            { title: 'Zakat Fund', desc: 'Eligible contributions for students', icon: Landmark, color: 'text-amber-600', bg: 'bg-amber-50' },
            { title: 'Sponsor a Scholar', desc: 'Cover tuition for a student', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
            { title: 'Campus Expansion', desc: 'Sadaqah Jariyah for facilities', icon: Building2, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { title: 'General Sadaqah', desc: 'Operational and community needs', icon: Heart, color: 'text-teal-600', bg: 'bg-teal-50' }
          ].map((cause, idx) => (
            <button key={idx} className="w-full flex items-center p-3.5 bg-white rounded-[20px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] active:scale-[0.98] transition-transform text-left">
              <div className={`w-12 h-12 rounded-[14px] ${cause.bg} flex items-center justify-center shrink-0 mr-4`}>
                <cause.icon className={`w-6 h-6 ${cause.color}`} />
              </div>
              <div className="flex-1">
                <div className="font-bold text-[14px] text-gray-900 leading-tight mb-0.5">{cause.title}</div>
                <div className="text-[11px] text-gray-500 leading-snug">{cause.desc}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 ml-2" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

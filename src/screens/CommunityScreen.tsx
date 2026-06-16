import { Calendar, MapPin, Users, HeartHandshake, Image as ImageIcon, Clock, ChevronRight } from 'lucide-react';
import React from 'react';

export const CommunityScreen: React.FC = () => {
  return (
    <div className="max-w-md mx-auto w-full px-4 pt-4 pb-24 space-y-6">
      <div className="space-y-1 pb-1">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Community</h2>
        <p className="text-gray-500 text-xs">Stay connected with events and news.</p>
      </div>

      {/* Upcoming Events */}
      <section>
        <div className="flex justify-between items-end mb-3 px-1">
          <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
            Upcoming Events
          </h3>
          <button className="text-[11px] text-primary font-bold">See All</button>
        </div>
        <div className="space-y-3">
          {[
            { title: "Annual Fiqh Seminar", date: "Oct 15, 2026", time: "18:00 - 20:00", loc: "Main Hall", color: 'bg-teal-50 text-teal-700' },
            { title: "Community Iftar", date: "Ramadan 10", time: "Maghrib", loc: "Courtyard", color: 'bg-accent/10 text-yellow-700' }
          ].map((ev, i) => (
            <div key={i} className="flex bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden active:scale-95 transition-transform">
              <div className={`${ev.color} px-3 py-3 flex flex-col items-center justify-center border-r border-gray-100 min-w-[65px]`}>
                <span className="text-[10px] font-bold uppercase">{ev.date.split(' ')[0]}</span>
                <span className="text-xl font-black">{ev.date.split(' ')[1]?.replace(',', '') || ev.date.split(' ')[1]}</span>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-center">
                <h4 className="font-bold text-[13px] text-gray-900 leading-tight mb-1">{ev.title}</h4>
                <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1 font-medium">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400" /> {ev.time}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400" /> {ev.loc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Links */}
      <section>
        <h3 className="font-bold text-sm text-gray-900 mb-3 px-1">Get Involved</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-white p-4 rounded-[20px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col items-start gap-4 active:scale-95 transition-transform">
            <div className="w-10 h-10 bg-blue-50 rounded-[12px] flex items-center justify-center text-blue-600">
              <Users className="w-5 h-5" />
            </div>
            <span className="font-bold text-[13px] text-gray-900">Alumni Network</span>
          </button>
          <button className="bg-white p-4 rounded-[20px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col items-start gap-4 active:scale-95 transition-transform">
            <div className="w-10 h-10 bg-green-50 rounded-[12px] flex items-center justify-center text-green-600">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <span className="font-bold text-[13px] text-gray-900">Volunteer</span>
          </button>
          
          <button className="bg-white p-4 rounded-[20px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex items-center gap-3 active:scale-[0.98] transition-transform col-span-2 text-left justify-between">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-[12px] flex items-center justify-center text-purple-600 shrink-0">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-[13px] text-gray-900 block">Media Gallery</span>
                  <span className="text-[10px] text-gray-500 block">Photos & videos</span>
                </div>
             </div>
             <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </section>

    </div>
  );
};

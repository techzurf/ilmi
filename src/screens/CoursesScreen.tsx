import { BookMarked, Scale, Languages, Sparkles, Clock, GraduationCap, ChevronRight } from 'lucide-react';
import React from 'react';

export const CoursesScreen: React.FC = () => {
  const courses = [
    {
      title: "Law Degree Program",
      icon: Scale,
      duration: "4 Years",
      level: "Undergraduate",
      desc: "Accredited LLB combining civil law with Sharia.",
      color: "from-primary to-primary-light",
      highlight: true
    },
    {
      title: "Islamic Studies",
      icon: BookMarked,
      duration: "3 Years",
      level: "Undergraduate",
      desc: "Tafseer, Hadith, Fiqh, and Islamic History.",
      color: "from-teal-700 to-teal-500"
    },
    {
      title: "Arabic Language",
      icon: Languages,
      duration: "1-2 Years",
      level: "Intensive",
      desc: "From basic grammar to classical texts.",
      color: "from-amber-600 to-amber-500"
    },
    {
      title: "Hifz Program",
      icon: Sparkles,
      duration: "Flexible",
      level: "All Levels",
      desc: "Quran memorization with strong Tajweed.",
      color: "from-indigo-600 to-indigo-500"
    }
  ];

  return (
    <div className="max-w-md mx-auto w-full px-4 pt-4 pb-24 space-y-5">
      <div className="space-y-1 pb-1">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Programs</h2>
        <p className="text-gray-500 text-xs">Pathways designed to nurture intellect and faith.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {courses.map((course, idx) => {
          const Icon = course.icon;
          return (
            <div 
              key={idx} 
              className={`bg-white rounded-[20px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] border ${course.highlight ? 'border-accent/40' : 'border-gray-100'} active:scale-[0.98] transition-transform`}
            >
              <div className="p-4 flex gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white shrink-0 shadow-sm`}>
                  <Icon className="w-7 h-7" />
                </div>
                
                <div className="flex-1">
                  {course.highlight && (
                    <span className="bg-accent/10 text-yellow-700 text-[9px] font-bold px-2 py-0.5 rounded flex w-max mb-1.5 uppercase tracking-wide">
                      Flagship Route
                    </span>
                  )}
                  <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight">{course.title}</h3>
                  <p className="text-[11px] text-gray-500 mb-3 leading-snug">{course.desc}</p>
                  
                  <div className="flex items-center gap-3 text-[10px] font-medium text-gray-400">
                    <span className="flex items-center gap-1 bg-surface px-2 py-1 rounded-md"><Clock className="w-3 h-3 text-gray-500" /> {course.duration}</span>
                    <span className="flex items-center gap-1 bg-surface px-2 py-1 rounded-md"><GraduationCap className="w-3 h-3 text-gray-500" /> {course.level}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-300">
                   <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

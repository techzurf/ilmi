import { FileText, CheckCircle2, ChevronRight, Phone, MessageCircle, MapPin } from 'lucide-react';
import React from 'react';

export const AdmissionsScreen: React.FC = () => {
  const steps = [
    { title: 'Submit Application', desc: 'Fill out the online form with your details.' },
    { title: 'Entrance Assessment', desc: 'Standardized test for basic Islamic knowledge.' },
    { title: 'Interview', desc: 'A meeting with our faculty board.' },
    { title: 'Enrollment', desc: 'Secure your seat and complete registration.' },
  ];

  return (
    <div className="max-w-md mx-auto w-full px-4 pt-4 pb-24 space-y-6">
      <div className="space-y-1 pb-2">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Admissions</h2>
        <p className="text-gray-500 text-xs">Accepting applications for the Fall 2026 intake.</p>
      </div>

      <div className="bg-white rounded-[20px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100">
        <h3 className="font-bold text-sm text-primary mb-5 flex items-center gap-2">
          <FileText className="w-4 h-4 text-secondary" /> Application Process
        </h3>
        <div className="space-y-4 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px before:h-full before:w-[2px] before:bg-gray-100">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border-[3px] border-white bg-surface text-secondary shadow-sm shrink-0 z-10 -ml-1">
                <span className="font-bold text-[11px]">{idx + 1}</span>
              </div>
              <div className="bg-surface p-3 rounded-xl border border-gray-100 w-full">
                <h4 className="font-bold text-[13px] text-gray-900 leading-tight">{step.title}</h4>
                <p className="text-[11px] text-gray-500 mt-1 leading-snug">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary text-white rounded-[20px] p-5 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-islamic-pattern opacity-10"></div>
        <div className="relative z-10 flex flex-col items-center text-center space-y-3">
          <h3 className="font-serif text-xl font-bold">Ready to Begin?</h3>
          <p className="text-primary-100 text-xs mb-1">
            Start your journey towards becoming a scholar and legal professional.
          </p>
          <button className="w-full py-3 bg-accent active:scale-95 text-primary font-bold rounded-xl shadow-sm transition-transform text-sm">
            Start Application
          </button>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <h3 className="font-bold text-sm text-gray-900 pl-1">Need Assistance?</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col items-start p-4 bg-white rounded-[16px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] active:scale-95 transition-transform gap-3">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900 text-[13px] leading-tight">WhatsApp</div>
              <div className="text-[10px] text-gray-500 mt-0.5">Chat with team</div>
            </div>
          </button>
          <button className="flex flex-col items-start p-4 bg-white rounded-[16px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] active:scale-95 transition-transform gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900 text-[13px] leading-tight">Call Us</div>
              <div className="text-[10px] text-gray-500 mt-0.5">+1 234 567 8900</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};


import { Bell, User } from 'lucide-react';
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 left-0 right-0 bg-surface z-40 pt-[env(safe-area-inset-top)] pb-2">
      <div className="flex justify-between items-center px-4 h-14 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-[10px] flex items-center justify-center shadow-[0_2px_10px_rgba(15,118,110,0.4)] relative overflow-hidden">
            <div className="w-3.5 h-3.5 border-[1.5px] border-white/90 rotate-45 absolute rounded-[2px]"></div>
            <div className="w-3.5 h-3.5 border-[1.5px] border-white/90 absolute rounded-[2px]"></div>
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif font-bold text-lg text-primary tracking-tight leading-none mb-0.5">Ilmi Connect</h1>
            <span className="text-[9px] text-gray-500 font-medium leading-none tracking-wide uppercase">Learn • Connect • Grow</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-1.5 text-gray-500 hover:text-primary transition-colors bg-white rounded-full shadow-sm border border-gray-100">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
          </button>
          <button className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary-light p-[2px] shadow-sm">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
               <User className="w-5 h-5 text-gray-400 mt-1" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

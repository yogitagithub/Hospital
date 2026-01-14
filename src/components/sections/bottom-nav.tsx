"use client";

import React from 'react';
import { Home, LogIn, Phone } from 'lucide-react';

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
      <div className="flex items-center justify-around h-[70px] px-2 relative">
        <a href="/" className="flex flex-col items-center gap-1 flex-1">
          <Home className="w-6 h-6 text-[#11799B]" />
          <span className="text-[12px] font-medium text-[#11799B]">Home</span>
        </a>

        <a href="tel:03111222398" className="flex flex-col items-center gap-1 flex-1">
          <Phone className="w-6 h-6 text-[#444444]" />
          <span className="text-[12px] font-medium text-[#444444]">Helpline</span>
        </a>

        <a href="#" className="flex flex-col items-center gap-1 flex-1">
          <LogIn className="w-6 h-6 text-[#444444]" />
          <span className="text-[12px] font-medium text-[#444444]">Login</span>
        </a>
      </div>
    </div>
  );
};

export default BottomNav;

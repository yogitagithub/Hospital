"use client";

import React from 'react';
import Image from 'next/image';
import { Star, Search } from 'lucide-react';

const WhyMediHelp = () => {
  const valueProps = [
    {
      number: 1,
      title: "PMC Verified Doctors",
      description: "16,000+ Doctors Available",
    },
    {
      number: 2,
      title: "15/7 Customer Support Well",
      description: "Trained & Supportive Team",
    },
    {
      number: 3,
      title: "Secure Online Payments",
      description: "SSL-encrypted",
    },
  ];

  return (
    <section className="bg-white py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Search by Diseases Bar */}
        <div className="mb-10 max-w-[600px] mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by Diseases"
              className="w-full h-[54px] pl-5 pr-12 rounded-[10px] border border-[#E0E0E0] text-[16px] text-[#333333] focus:outline-none focus:border-[#11799B]"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 w-[34px] h-[34px] flex items-center justify-center">
              <Search className="w-[24px] h-[24px] text-[#11799B]" />
            </div>
          </div>
        </div>

        <h2 className="text-[22px] font-bold text-[#333333] mb-8">Why MediHelp?</h2>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left: Value Propositions */}
          <div className="w-full md:w-1/2 space-y-10">
            {valueProps.map((prop) => (
              <div key={prop.number} className="flex items-center gap-6">
                <div className="flex-shrink-0 w-[48px] h-[48px] rounded-full bg-[#E9F7F5] flex items-center justify-center text-[#11799B] font-bold text-[20px]">
                  {prop.number}
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#333333] leading-tight">{prop.title}</h3>
                  <p className="text-[15px] text-[#666666] mt-1">{prop.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Mobile App Mockup */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
             <div className="relative w-[280px]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/app-final-gif-24.gif"
                  alt="MediHelp Mobile App Mockup"
                  width={280}
                  height={560}
                  className="w-full h-auto object-contain"
                />
             </div>
          </div>
        </div>

        {/* Google Rating */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="w-12 h-12 relative">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/google-logo-25.avif"
              alt="Google Logo"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[28px] font-bold text-[#333333]">4.5</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={22} className="fill-[#F9A825] text-[#F9A825]" />
              ))}
              <div className="relative">
                <Star size={22} className="fill-[#EEEEEE] text-[#EEEEEE]" />
                <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
                  <Star size={22} className="fill-[#F9A825] text-[#F9A825]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMediHelp;

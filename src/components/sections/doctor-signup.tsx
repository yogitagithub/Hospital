"use client";

import React from 'react';
import Image from 'next/image';

const DoctorSignup = () => {
  return (
    <section className="container mx-auto px-4 py-8 md:py-12">
      <div className="bg-[#e2f1f2] rounded-[10px] overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[220px]">
        {/* Left Side: Doctors Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start pt-6 md:pt-0">
          <div className="relative w-full max-w-[400px] h-[200px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/are-doctor-26.avif"
              alt="Medical Professionals"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 px-6 py-8 md:py-0 text-center md:text-left flex flex-col items-center md:items-start">
          <h2 className="text-[#004e69] text-[20px] font-bold mb-2 leading-[1.4]">
            Are You A Doctor?
          </h2>
          <p className="text-[#333333] text-[14px] mb-6 font-normal">
            Get Connected with Us through the Connect App.
          </p>
          <a
            href="#/register/doctor"
            className="inline-block bg-[#004e69] text-white px-8 py-2.5 rounded-[6px] text-[14px] font-semibold hover:opacity-90 transition-opacity duration-200 shadow-sm"
          >
            Download Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default DoctorSignup;
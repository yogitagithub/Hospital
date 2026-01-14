"use client";

import React from 'react';
import Image from 'next/image';

const AppShowcase = () => {
  return (
    <section className="bg-white py-10">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Doctor Registration CTA Banner */}
        <div className="relative bg-[#E1F1F2] rounded-[10px] overflow-hidden flex flex-col md:flex-row items-center px-6 md:px-12 py-8 md:py-0 min-h-[220px]">
          {/* Left: Doctor Images (Mobile & Desktop) */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start h-[180px] md:h-[220px] relative">
            <div className="relative w-full h-full max-w-[400px]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/are-doctor-26.avif"
                alt="Doctors team"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10">
            <h2 className="text-[22px] md:text-[24px] font-bold text-[#004E69] mb-2">
              Are You A Doctor?
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#333333] mb-6">
              Get Connected with Us through the Connect App.
            </p>
            <a
              href="#/download-app"
              className="bg-[#004E69] text-white px-10 py-3.5 rounded-[8px] font-bold text-[15px] transition-all hover:bg-[#003D52] shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: "#/download-app" } }, "*");
              }}
            >
              Download Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;

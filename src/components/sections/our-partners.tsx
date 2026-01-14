"use client";

import React from 'react';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';

import Marquee from 'react-fast-marquee';

const OurPartners = () => {
  const partners = [
    {
      name: "Easypaisa",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/easypaisa-1766390444459.png?width=8000&height=8000&resize=contain"
    },
    {
      name: "Graana",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/graana-1766390444575.avif"
    },
    {
      name: "Martin Dow",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/martin-1766390444726.avif"
    },
    {
      name: "Zameen.com",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/zameen-1766390445067.avif"
    },
    {
      name: "Adamjee",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/adamjee_logo-1766390445066.avif"
    },
    {
      name: "Chughtai",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/chughtai-1766390445068.avif"
    },
    {
      name: "TCS",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/tcs-1766390445069.avif"
    }
  ];

  return (
    <section className="bg-white py-10">
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[20px] font-bold text-[#333333]">Our Partners</h2>
          <button 
            className="flex items-center gap-1 text-[17px] font-bold text-[#333333]"
            onClick={() => window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: "#/partners" } }, "*")}
          >
            Join Us <ChevronRight size={20} />
          </button>
        </div>

        <div className="overflow-hidden">
          <Marquee 
            gradient={false} 
            speed={40} 
            pauseOnHover={true}
            direction="left"
          >
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center mx-10 grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="h-12 md:h-16 w-auto object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/150?text=" + partner.name;
                  }}
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default OurPartners;

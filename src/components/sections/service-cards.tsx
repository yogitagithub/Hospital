"use client";

import React from 'react';
import Image from 'next/image';
import { Heart, Building2, ChevronDown } from 'lucide-react';

const ServiceCards = () => {
  return (
    <section className="bg-white py-6 md:py-10">
      <div className="container mx-auto max-w-[1200px] px-4">
        <h2 className="text-[20px] md:text-[24px] font-bold text-[#333333] mb-6">
          How can we help you today?
        </h2>

        {/* Primary Large Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-6">
          
          {/* Video Consultation Card */}
          <div className="md:col-span-4 lg:col-span-3">
            <a href="#" className="block h-full group">
              <div className="relative h-full min-h-[220px] md:min-h-[340px] bg-[#e6f7f9] rounded-[20px] p-6 overflow-hidden transition-all duration-300 hover:shadow-md">
                <div className="relative z-10">
                  <h3 className="text-[#004e69] text-[18px] font-bold leading-tight">Video Consultation</h3>
                  <p className="text-[#666666] text-[13px] mt-1 font-medium">PMC Verified Doctors</p>
                </div>
                <div className="absolute bottom-0 right-[-10px] w-[200px] md:w-[220px] h-[180px] md:h-[260px]">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/online-doctor-clinic-young-woman-1.avif"
                    alt="Video Consultation"
                    fill
                    className="object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
              </div>
            </a>
          </div>

          {/* Stacked Center Cards */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col gap-4">
            {/* In-clinic Visit Card */}
            <a href="#" className="block flex-1 group">
              <div className="relative h-full min-h-[120px] md:min-h-[162px] bg-[#fdf2e9] rounded-[20px] p-6 overflow-hidden transition-all duration-300 hover:shadow-md">
                <div className="relative z-10">
                  <h3 className="text-[#333333] text-[18px] font-bold leading-tight">In-clinic Visit</h3>
                  <p className="text-[#666666] text-[13px] mt-1 font-medium">Book Appointment</p>
                </div>
                <div className="absolute top-0 right-0 h-full w-[160px] md:w-[180px]">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/female-doc-2.avif"
                    alt="In-clinic Visit"
                    fill
                    className="object-contain object-right-bottom transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </a>

            {/* Weight Loss Clinic Card */}
            <a href="#" className="block flex-1 group">
              <div className="relative h-full min-h-[120px] md:min-h-[162px] bg-[#fef9e7] rounded-[20px] p-6 overflow-hidden transition-all duration-300 hover:shadow-md">
                <div className="relative z-10">
                  <h3 className="text-[#333333] text-[18px] font-bold leading-tight">Weight Loss Clinic</h3>
                  <p className="text-[#666666] text-[13px] mt-1 font-medium">Healthy Lifestyle</p>
                </div>
                <div className="absolute top-0 right-0 h-full w-[160px] md:w-[180px]">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/waight-loss-man-3.avif"
                    alt="Weight Loss Clinic"
                    fill
                    className="object-contain object-right-bottom transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </a>
          </div>

          {/* Instant Doctor Card */}
          <div className="md:col-span-4 lg:col-span-5">
            <a href="#" className="block h-full group">
              <div className="relative h-full min-h-[180px] md:min-h-[340px] bg-[#e0f2f1] rounded-[20px] p-6 overflow-hidden transition-all duration-300 hover:shadow-md">
                <div className="relative z-10 max-w-[60%]">
                  <div className="w-[140px] h-[36px] relative mb-4">
                    <Image
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/instant-doctorlogo-4.png"
                      alt="Instant Doctor Logo"
                      fill
                      className="object-contain object-left"
                    />
                  </div>
                  <h3 className="text-[#333333] text-[16px] md:text-[20px] font-bold leading-tight">Get Instant Relief in a Click</h3>
                </div>
                <div className="absolute bottom-0 right-0 h-full w-[240px] md:w-[320px]">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/instant-img-5.avif"
                    alt="Instant Doctor"
                    fill
                    className="object-contain object-right-bottom transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Small Icon Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {/* Labs */}
          <a href="#" className="group">
            <div className="bg-white border border-[#eeeeee] rounded-[16px] p-3 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#107897] hover:shadow-sm">
              <div className="w-[60px] h-[60px] relative mb-2">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/labs-images-6.avif"
                  alt="Labs"
                  fill
                  className="object-contain transition-transform group-hover:scale-110"
                />
              </div>
              <span className="text-[#333333] font-bold text-[14px]">Labs</span>
            </div>
          </a>

          {/* Medicines */}
          <a href="#" className="group">
            <div className="bg-white border border-[#eeeeee] rounded-[16px] p-3 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#107897] hover:shadow-sm">
              <div className="w-[60px] h-[60px] relative mb-2">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/medician-box-7.avif"
                  alt="Medicines"
                  fill
                  className="object-contain transition-transform group-hover:scale-110"
                />
              </div>
              <span className="text-[#333333] font-bold text-[14px]">Medicines</span>
            </div>
          </a>

          {/* Health Hub */}
          <a href="#" className="group">
            <div className="bg-white border border-[#eeeeee] rounded-[16px] p-3 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#107897] hover:shadow-sm">
              <div className="w-[60px] h-[60px] bg-[#f8f9fa] rounded-full flex items-center justify-center mb-2 overflow-hidden">
                <div className="text-[#ef4444] transform transition-transform group-hover:scale-110">
                  <Heart fill="currentColor" size={32} />
                </div>
              </div>
              <span className="text-[#333333] font-bold text-[14px]">Health Hub</span>
            </div>
          </a>

          {/* Hospitals */}
          <a href="#" className="group">
            <div className="bg-white border border-[#eeeeee] rounded-[16px] p-3 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#107897] hover:shadow-sm">
              <div className="w-[60px] h-[60px] bg-[#f8f9fa] rounded-full flex items-center justify-center mb-2 overflow-hidden">
                <div className="text-[#004e69] transform transition-transform group-hover:scale-110">
                  <Building2 size={32} />
                </div>
              </div>
              <span className="text-[#333333] font-bold text-[14px]">Hospitals</span>
            </div>
          </a>

          {/* Surgeries */}
          <a href="#" className="group">
            <div className="bg-white border border-[#eeeeee] rounded-[16px] p-3 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#107897] hover:shadow-sm">
              <div className="w-[60px] h-[60px] relative mb-2">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/many-kind-medical-10.avif"
                  alt="Surgeries"
                  fill
                  className="object-contain transition-transform group-hover:scale-110"
                />
              </div>
              <span className="text-[#333333] font-bold text-[14px]">Surgeries</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
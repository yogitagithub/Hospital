import React from 'react';
import Image from 'next/image';

const ServiceGrid = () => {
  return (
    <section className="bg-white py-4 md:py-6">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Top Left: Video Consultation (Tall) */}
          <div className="md:row-span-2">
            <a 
              href="#"
              className="group relative flex flex-col h-full bg-[#E9F7FA] rounded-[24px] p-6 md:p-8 transition-all duration-300 hover:shadow-lg overflow-hidden min-h-[320px] md:min-h-[380px]"
            >
              <div className="relative z-10">
                <h3 className="text-[#004E69] text-xl md:text-2xl font-bold leading-tight mb-1">
                  Video Consultation
                </h3>
                <p className="text-[#4A5568] text-base md:text-lg font-medium">
                  PMC Verified Doctors
                </p>
              </div>
              <div className="mt-auto flex justify-center items-end h-full">
                <div className="relative w-full h-[240px] md:h-[280px]">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/online-doctor-clinic-young-woman-1.avif"
                    alt="Video Consultation"
                    fill
                    className="object-contain object-bottom transform group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                </div>
              </div>
            </a>
          </div>

          {/* Top Right: In-clinic Visit */}
          <div className="md:col-span-1">
            <a 
              href="#"
              className="group relative flex h-[150px] md:h-[180px] bg-[#FEEDDF] rounded-[24px] p-5 md:p-6 transition-all duration-300 hover:shadow-lg overflow-hidden"
            >
              <div className="flex-1 relative z-10">
                <h3 className="text-[#004E69] text-xl md:text-2xl font-bold leading-tight mb-1">
                  In-clinic Visit
                </h3>
                <p className="text-[#4A5568] text-base md:text-lg font-medium">
                  Book Appointment
                </p>
              </div>
              <div className="w-[140px] md:w-[180px] h-full relative">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/female-doc-2.avif"
                  alt="In-clinic Visit"
                  fill
                  className="object-contain object-bottom transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </a>
          </div>

          {/* Middle Right: Weight Loss Clinic */}
          <div className="md:col-span-1">
            <a 
              href="#"
              className="group relative flex h-[150px] md:h-[180px] bg-[#FFF8E6] rounded-[24px] p-5 md:p-6 transition-all duration-300 hover:shadow-lg overflow-hidden"
            >
              <div className="flex-1 relative z-10">
                <h3 className="text-[#004E69] text-xl md:text-2xl font-bold leading-tight mb-1">
                  Weight Loss Clinic
                </h3>
                <p className="text-[#4A5568] text-base md:text-lg font-medium">
                  Healthy Lifestyle
                </p>
              </div>
              <div className="w-[140px] md:w-[180px] h-full relative">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/waight-loss-man-3.avif"
                  alt="Weight Loss Clinic"
                  fill
                  className="object-contain object-bottom transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </a>
          </div>

          {/* Bottom: Instant Doctor + (Full Width) */}
          <div className="md:col-span-2">
            <a 
              href="#"
              className="group relative flex flex-col md:flex-row h-auto md:h-[160px] bg-[#E2F2EF] rounded-[24px] p-6 md:px-10 transition-all duration-300 hover:shadow-lg overflow-hidden"
            >
              <div className="flex items-center gap-4 flex-1 relative z-10">
                {/* Yellow Bolt Icon */}
                <div className="hidden md:block">
                  <svg width="32" height="42" viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M44.4 22.8H26.4L33.6 0L0 37.2H18L10.8 64L44.4 22.8Z" fill="#FBBF24" />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="md:hidden">
                      <svg width="20" height="26" viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M44.4 22.8H26.4L33.6 0L0 37.2H18L10.8 64L44.4 22.8Z" fill="#FBBF24" />
                      </svg>
                    </div>
                    <h3 className="text-[#004E69] text-2xl md:text-4xl font-extrabold uppercase tracking-tight">
                      INSTANT DOCTOR <span className="text-[#E53E3E]">+</span>
                    </h3>
                  </div>
                  <p className="text-[#4A5568] text-lg md:text-xl font-medium">
                    Get Instant Relief in a Click
                  </p>
                </div>
              </div>
              <div className="w-full md:w-[200px] h-[140px] md:h-full relative mt-4 md:mt-0">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/instant-img-5.avif"
                  alt="Instant Doctor"
                  fill
                  className="object-contain object-bottom transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;

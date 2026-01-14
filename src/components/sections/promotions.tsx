import React from 'react';
import { Check } from 'lucide-react';
import Image from 'next/image';

const PromotionsSection = () => {
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-[20px] font-bold text-[#333333] tracking-tight">Promotions</h2>
        </div>

        {/* Obesity Management Banner */}
        <div className="mb-8">
          <div className="w-full max-w-[320px] md:max-w-[400px]">
            <a 
              href="#" 
              className="block overflow-hidden rounded-[12px] transition-standard hover:shadow-md"
            >
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/compressed_machter-vv2-89-11.jpg"
                alt="Obesity is manageable with the right support - The Obesity Management Clinic"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </a>
          </div>
        </div>

        {/* Free Medical Advice Banner */}
        <div className="relative bg-[#E9F7F5] rounded-[12px] overflow-hidden min-h-[200px] md:min-h-[240px] flex items-center">
          <div className="w-full md:w-[70%] p-6 md:p-10 z-10">
            <h3 className="text-[#004E69] text-[18px] md:text-[22px] font-bold mb-4 leading-snug">
              Get free medical advice by asking a doctor
            </h3>
            
            <ul className="space-y-2 mb-6 md:mb-8">
              <li className="flex items-center text-[#666666] text-[14px]">
                <span className="mr-2 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-[#11799B] stroke-[3px]" />
                </span>
                Ask a question anonymously
              </li>
              <li className="flex items-center text-[#666666] text-[14px]">
                <span className="mr-2 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-[#11799B] stroke-[3px]" />
                </span>
                Get a reply from PMC verified doctors
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-white text-[#004E69] text-[14px] font-semibold rounded-[6px] border border-[#EEEEEE] shadow-sm hover:bg-gray-50 transition-standard min-w-[160px]"
              >
                View All Questions
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-[#004E69] text-white text-[14px] font-semibold rounded-[6px] hover:bg-[#003D52] transition-standard min-w-[160px]"
              >
                Ask a Question
              </a>
            </div>
          </div>

          {/* Doctor Image Decoration */}
          <div className="hidden md:block absolute right-0 bottom-0 h-full w-[35%] overflow-visible">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/question-women-12.avif"
              alt="Medical Professional"
              className="absolute bottom-0 right-0 h-[100%] lg:h-[110%] w-auto object-contain object-right-bottom"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionsSection;
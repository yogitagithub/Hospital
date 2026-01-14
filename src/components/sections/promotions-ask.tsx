"use client";

import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';

const PromotionsAskSection = () => {
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Promotions Heading */}
        <div className="mb-6">
          <h2 className="text-[#333333] text-[20px] font-semibold leading-[1.4]">
            Promotions
          </h2>
        </div>

        {/* Obesity Banner */}
        <div className="mb-8 overflow-hidden rounded-[10px]">
          <a href="#" className="block w-full">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/compressed_machter-vv2-89-11.jpg"
              alt="Obesity is manageable banner"
              className="w-full h-auto object-cover rounded-[10px]"
              width={1168}
              height={150}
            />
          </a>
        </div>

        {/* Ask a Doctor CTA Section */}
        <div className="relative overflow-hidden rounded-[12px] bg-[#e6f3f5] p-6 md:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
            {/* Content Column */}
            <div className="lg:col-span-7 z-10">
              <h3 className="text-[#004e69] text-[18px] md:text-[20px] font-bold mb-4">
                Get free medical advice by asking a doctor
              </h3>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-[#333333] text-[14px]">
                  <Check className="w-4 h-4 text-[#107897]" strokeWidth={3} />
                  <span>Ask a question anonymously</span>
                </li>
                <li className="flex items-center gap-2 text-[#333333] text-[14px]">
                  <Check className="w-4 h-4 text-[#107897]" strokeWidth={3} />
                  <span>Get a reply from PMC verified doctors</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#"
                  className="inline-flex items-center justify-center bg-white text-[#004e69] border border-[#eeeeee] px-6 py-2.5 rounded-[8px] font-semibold text-[14px] shadow-sm hover:bg-gray-50 transition-colors text-center"
                >
                  View All Questions
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center bg-[#004e69] text-white px-6 py-2.5 rounded-[8px] font-semibold text-[14px] hover:opacity-90 transition-opacity text-center"
                >
                  Ask a Question
                </a>
              </div>
            </div>

            {/* Image Column - Visible on larger screens, positioned absolutely or relative grid */}
            <div className="lg:col-span-5 relative h-full min-h-[120px] lg:min-h-0 flex justify-end items-end">
              <div className="relative w-full max-w-[320px] lg:max-w-none lg:absolute lg:-bottom-10 lg:-right-4 xl:-right-10">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/question-women-12.avif"
                  alt="Female doctor"
                  className="w-full h-auto object-contain"
                  width={400}
                  height={300}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionsAskSection;
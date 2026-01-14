'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const categories = [
  {
    name: 'Labs',
    img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/labs-images-6.avif',
    href: '#/labs',
  },
  {
    name: 'Medicines',
    img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/medician-box-7.avif',
    href: '#/medicines',
  },
  {
    name: 'Health Hub',
    img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/blogs-8.png',
    href: '#/healthhub/',
  },
  {
    name: 'Hospitals',
    img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/hands-unrecogniza-9.avif',
    href: '#/hospitals',
  },
  {
    name: 'Surgeries',
    img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/many-kind-medical-10.avif',
    href: '#/surgeries',
  },
];

const CategoryScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress);
    }
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <section className="bg-white pt-2 pb-6">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Scroll Container */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto gap-3 md:gap-4 pb-4 no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((category, index) => (
            <a
              key={index}
              href={category.href}
              className="flex-shrink-0 w-[125px] md:w-[180px] group"
            >
              <div className="bg-[#F8FDFF] rounded-[16px] overflow-hidden border border-[#E0F2F7] transition-all duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                {/* Image Area */}
                <div className="h-[90px] md:h-[130px] relative bg-[#E9F7F5]">
                  <Image
                    src={category.img}
                    alt={category.name}
                    fill
                    className="object-contain p-0"
                  />
                </div>
                {/* Text Area */}
                <div className="bg-white py-2 px-1 text-center">
                  <span className="text-[#004E69] text-[15px] md:text-[17px] font-extrabold block truncate px-2">
                    {category.name}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Scroll Progress Bar (Matching Screenshot) */}
        <div className="mt-2 mx-auto w-[90%] md:w-[300px] h-[3px] bg-[#EEEEEE] rounded-full overflow-hidden relative">
          <div 
            className="absolute top-0 h-full bg-[#888888] rounded-full transition-all duration-150 ease-out"
            style={{ 
              width: '40%', 
              left: `${scrollProgress * 0.6}%` 
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default CategoryScroll;

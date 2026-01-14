"use client";

import React, { useEffect, useState } from 'react';
import { MapPin, Search, ChevronDown } from 'lucide-react';

interface City {
  id: number;
  name: string;
}

const HeroSearch = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState("Bangladesh");
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  useEffect(() => {
    fetch('/api/cities')
      .then(res => res.json())
      .then(data => setCities(data))
      .catch(err => console.error("Failed to fetch cities:", err));
  }, []);

  return (
    <section className="bg-white pt-4 pb-4 md:pt-6 md:pb-3">
      <div className="container mx-auto max-w-[1200px] px-4">
        {/* User Greeting Section */}
        <div className="flex items-center mb-6">
          <div className="flex items-center w-full">
            <span 
              className="flex items-center justify-center text-white bg-[#004E69] rounded-full text-center mr-3 font-semibold"
              style={{ width: '30px', height: '30px', fontSize: '14px' }}
            >
              G
            </span>
            <p className="m-0 text-[#333333] font-normal text-[14px]">
              Hello, Guest!
            </p>
          </div>
        </div>

        {/* Heading Section */}
        <div className="hidden md:block mb-8">
          <h1 className="text-[#333333] font-bold text-[24px] leading-tight">
            Find the Best Doctor Near You
          </h1>
        </div>

        {/* Search Bar Section */}
        <div className="w-full flex justify-center mb-2">
          <div className="w-full md:max-w-[800px] flex items-center">
            <div className="relative flex-grow flex items-center bg-white border border-[#CCCCCC] rounded-[25px] h-[50px] shadow-sm overflow-hidden">
              {/* City Selection Part */}
              <div 
                className="hidden sm:flex items-center px-4 border-r border-[#EEEEEE] min-w-[140px] md:min-w-[180px] cursor-pointer relative"
                onClick={() => setShowCityDropdown(!showCityDropdown)}
              >
                <MapPin className="text-[#11799B] mr-2" size={18} />
                <span className="text-[#333333] text-[14px] flex-grow truncate">{selectedCity}</span>
                <ChevronDown className="text-[#666666] ml-2" size={14} />
                
                {showCityDropdown && cities.length > 0 && (
                   <div className="absolute top-[55px] left-0 w-full bg-white border border-[#EEEEEE] shadow-lg rounded-md z-50 max-h-[200px] overflow-y-auto">
                     {cities.map(city => (
                       <div 
                         key={city.id} 
                         className="px-4 py-2 text-[14px] hover:bg-[#E9F7F5] transition-colors"
                         onClick={() => {
                           setSelectedCity(city.name);
                           setShowCityDropdown(false);
                         }}
                       >
                         {city.name}
                       </div>
                     ))}
                   </div>
                )}
              </div>

              {/* Doctor/Specialty Search Part */}
              <div className="flex-grow flex items-center px-4">
                <input
                  type="text"
                  placeholder="Search by Doctors, Symptoms, Specialties & Hospitals."
                  className="w-full h-full bg-transparent border-none outline-none text-[#333333] text-[14px] placeholder:text-[#666666]"
                />
              </div>

              {/* Search Button */}
              <div className="pr-1">
                <button 
                  className="bg-[#004E69] hover:bg-[#11799B] text-white rounded-full flex items-center justify-center transition-colors"
                  style={{ width: '42px', height: '42px' }}
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Heading (only visible on small screens) */}
        <div className="md:hidden mt-6 mb-2">
          <h2 className="text-[#333333] font-bold text-[18px]">
            Find the Best Doctor Near You
          </h2>
        </div>
      </div>

      <style jsx global>{`
        .searchbar-sticky {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: white;
          padding-top: 10px;
          padding-bottom: 10px;
          transition: all 0.3s ease;
        }
        
        @media (max-width: 767px) {
          .container {
            padding-left: 15px;
            padding-right: 15px;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSearch;

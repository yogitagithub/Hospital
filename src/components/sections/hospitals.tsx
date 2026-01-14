import React from 'react';
import { Hospital, MapPin, ChevronRight } from 'lucide-react';

interface HospitalData {
  name: string;
  address: string;
  link: string;
}

const hospitals: HospitalData[] = [
  {
    name: "Evercare Hospital Dhaka",
    address: "Plot 81, Block E, Bashundhara R/A, Dhaka 1229, Bangladesh",
    link: "#"
  },
  {
    name: "Square Hospital",
    address: "18/F, Bir Uttam Qazi Nuruzzaman Sarak, West Panthapath, Dhaka 1205, Bangladesh",
    link: "#"
  },
  {
    name: "United Hospital",
    address: "Plot 15, Road 71, Gulshan 2, Dhaka 1212, Bangladesh",
    link: "#"
  }
];

const HospitalCard = ({ hospital }: { hospital: HospitalData }) => {
  return (
    <a 
      href={hospital.link}
      className="group relative flex flex-col justify-between p-4 rounded-lg bg-[#5399ac] text-white hover:opacity-90 transition-all duration-200 shadow-[0_2px_10px_rgba(0,0,0,0.05)] h-full min-h-[105px]"
    >
      <div className="flex items-start gap-2 mb-2">
        <div className="mt-0.5 shrink-0">
          <Hospital size={16} fill="currentColor" fillOpacity={0.2} strokeWidth={2.5} />
        </div>
        <h3 className="text-[14px] font-semibold leading-[1.3] line-clamp-1">
          {hospital.name}
        </h3>
      </div>
      
      <div className="flex items-start gap-2 pr-6">
        <div className="mt-0.5 shrink-0">
          <MapPin size={14} fill="currentColor" fillOpacity={0.2} strokeWidth={2.5} />
        </div>
        <p className="text-[12px] font-normal leading-[1.4] opacity-90 line-clamp-2">
          {hospital.address}
        </p>
      </div>

      <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-80 group-hover:translate-x-1 transition-transform">
        <ChevronRight size={18} strokeWidth={2.5} />
      </div>
    </a>
  );
};

const HospitalsSection = () => {
  return (
    <section className="w-full py-12 bg-white">
      <div className="container mx-auto max-w-[1200px] px-4 lg:px-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[22px] font-bold text-[#333333] tracking-tight">
            Hospitals in Bangladesh
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hospitals.map((hospital, index) => (
            <div key={index} className="w-full">
              <HospitalCard hospital={hospital} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HospitalsSection;

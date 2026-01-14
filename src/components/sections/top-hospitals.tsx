"use client";

import React, { useEffect, useState } from 'react';
import { Hospital, MapPin, ChevronRight } from 'lucide-react';

interface HospitalData {
  id: number;
  name: string;
  location: string;
  link?: string;
}

const HospitalCard = ({ hospital }: { hospital: HospitalData }) => {
  return (
    <a 
      href={hospital.link || "#"}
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
          {hospital.location}
        </p>
      </div>

      <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-80 group-hover:translate-x-1 transition-transform">
        <ChevronRight size={18} strokeWidth={2.5} />
      </div>
    </a>
  );
};

const TopHospitals = () => {
  const [hospitals, setHospitals] = useState<HospitalData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/hospitals')
      .then(res => res.json())
      .then(data => {
        setHospitals(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch hospitals:", err);
        setLoading(false);
      });
  }, []);

  if (loading && hospitals.length === 0) return null;

  return (
    <section className="w-full py-12 bg-[#F8F9FA]">
      <div className="container mx-auto max-w-[1200px] px-4 lg:px-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[22px] font-bold text-[#333333] tracking-tight">
            Top Hospitals in Bangladesh
          </h2>
          <a href="#" className="text-[#11799B] text-[14px] font-semibold hover:underline">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hospitals.map((hospital) => (
            <div key={hospital.id} className="w-full">
              <HospitalCard hospital={hospital} />
            </div>
          ))}
          {!loading && hospitals.length === 0 && (
            <p className="text-gray-500">No hospitals found.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default TopHospitals;

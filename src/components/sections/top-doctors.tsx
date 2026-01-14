"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

interface Doctor {
  id: number;
  user: { name: string };
  specialty: { name: string };
  experience_years: number;
  rating: number;
  fee: number;
  image?: string;
}

const DoctorCard = ({ doctor }: { doctor: Doctor }) => {
  const imageUrl = doctor.image || "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-mariam-khalid-gynecologist-lahore-71_450X450-13.webp";
  return (
    <div className="flex-shrink-0 w-[350px] bg-gradient-to-r from-[#11799B] to-[#004E69] rounded-lg p-[15px] shadow-sm relative overflow-hidden transition-standard hover:shadow-md cursor-pointer">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-[75px] h-[75px] relative rounded-full border-2 border-white/20 overflow-hidden">
          <Image
            src={imageUrl}
            alt={doctor.user?.name || "Doctor"}
            fill
            className="object-cover"
            sizes="75px"
          />
        </div>
        <div className="flex-grow text-white">
          <h3 className="text-[16px] font-semibold leading-tight mb-1 truncate">
            {doctor.user?.name}
          </h3>
          <p className="text-[14px] leading-tight mb-1 opacity-90">{doctor.specialty?.name}</p>
          <p className="text-[12px] opacity-80">{doctor.experience_years} years experience</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-white border-t border-white/10 pt-3">
        <div className="flex items-center gap-1">
          <Star size={14} fill="#F9A825" stroke="#F9A825" />
          <span className="text-[13px] font-medium">{doctor.rating || '0.0'}</span>
        </div>
        <div className="text-[14px] font-bold">
          Rs. {doctor.fee}
        </div>
      </div>
    </div>
  );
};

export default function TopDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch doctors:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return null;

  return (
    <section className="bg-[#E9F7F5] py-10 overflow-hidden">
      <div className="container max-w-[1200px] mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-[20px] font-bold text-[#333333]">
            Doctors in Bangladesh
          </h2>
        </div>
        
        <div className="relative group">
          <div className="flex gap-5 overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 snap-x">
            {doctors.length > 0 ? (
              doctors.map((doctor) => (
                <div key={doctor.id} className="snap-start">
                  <DoctorCard doctor={doctor} />
                </div>
              ))
            ) : (
              <p className="text-gray-500">No doctors found.</p>
            )}
          </div>
          <style jsx global>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}

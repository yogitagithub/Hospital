import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: string;
  fee: string;
  image: string;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Marian Khalid",
    specialty: "Gynecologist",
    experience: "10 years experience",
    rating: "4.9/5",
    fee: "Rs. 1,000",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-mariam-khalid-gynecologist-lahore-71_450X450-13.webp"
  },
  {
    id: 2,
    name: "Dr. Rabia Imran",
    specialty: "Dermatologist",
    experience: "8 years experience",
    rating: "4.9/5",
    fee: "Rs. 2,000",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-rabia-imran-dermatologist-lahore-9_450X450-14.webp"
  },
  {
    id: 3,
    name: "Dr. Sameera Naveed",
    specialty: "Psychiatrist",
    experience: "15 years experience",
    rating: "4.9/5",
    fee: "Rs. 3,000",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-sameera-naveed-psychiatrist-lahore-41_450X450-15.webp"
  },
  {
    id: 4,
    name: "Dr. Muhammad Rehman Gul",
    specialty: "General Physician",
    experience: "1 years experience",
    rating: "0/5",
    fee: "Rs. 700",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-mariam-khalid-gynecologist-lahore-71_450X450-13.webp"
  },
  {
    id: 5,
    name: "Asst. Prof. Dr. Fahmina Ashfaq",
    specialty: "Gastroenterologist",
    experience: "14 years experience",
    rating: "4.9/5",
    fee: "Rs. 3,000",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-rabia-imran-dermatologist-lahore-9_450X450-14.webp"
  },
  {
    id: 6,
    name: "Dr. Syed Safdar Raza",
    specialty: "Orthopedic Surgeon",
    experience: "42 years experience",
    rating: "4.9/5",
    fee: "Rs. 1,000",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-sameera-naveed-psychiatrist-lahore-41_450X450-15.webp"
  },
  {
    id: 7,
    name: "Dr. Mahum Imran",
    specialty: "Pediatrician",
    experience: "6 years experience",
    rating: "4.9/5",
    fee: "Rs. 1,500",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-mariam-khalid-gynecologist-lahore-71_450X450-13.webp"
  },
  {
    id: 8,
    name: "Prof. Dr. Muhammad Farooq",
    specialty: "Urologist",
    experience: "40 years experience",
    rating: "4.9/5",
    fee: "Rs. 2,499",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/dr-rabia-imran-dermatologist-lahore-9_450X450-14.webp"
  }
];

const FeaturedDoctors: React.FC = () => {
  return (
    <section className="bg-white py-[40px] px-4 md:px-0 overflow-hidden">
      <div className="container max-w-[1200px] mx-auto">
        <div className="mb-4">
          <h2 className="text-[20px] font-semibold text-[#333333] leading-[1.4]">
            Doctors in Bangladesh
          </h2>
        </div>

        <div className="flex overflow-x-auto pb-4 gap-[16px] no-scrollbar scroll-smooth">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="flex-shrink-0 w-[280px] md:w-[380px] h-[150px] bg-[#107897] rounded-[10px] p-[16px] text-white flex flex-col justify-between card-hover cursor-pointer"
              style={{
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)"
              }}
            >
              <div className="flex items-start gap-[12px]">
                <div className="relative w-[60px] h-[60px] flex-shrink-0">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    className="rounded-full object-cover border-2 border-white/20"
                  />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <h3 className="text-[16px] font-semibold leading-[1.2] truncate">
                    {doctor.name}
                  </h3>
                  <p className="text-[14px] font-normal opacity-90 leading-[1.5] truncate">
                    {doctor.specialty}
                  </p>
                  <p className="text-[14px] font-normal opacity-80 leading-[1.5]">
                    {doctor.experience}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-[4px]">
                  <Star className="w-[14px] h-[14px] fill-[#f1c40f] text-[#f1c40f]" />
                  <span className="text-[12px] font-medium leading-[1.3]">
                    {doctor.rating}
                  </span>
                </div>
                <div className="text-[14px] font-semibold leading-[1.5]">
                  {doctor.fee}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default FeaturedDoctors;
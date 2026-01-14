// Symptoms and Diseases section with side-scrolling
"use client";
import React, { useRef, useState, useEffect } from 'react';
import { 
  Thermometer, 
  HeartPulse, 
  UserRound, 
  Activity, 
  Wind, 
  Droplet, 
  Zap, 
  BrainCircuit,
  Bug,
  Waves,
  ShieldAlert,
  AlertTriangle,
  Stethoscope,
  ChevronRight,
  Search
} from 'lucide-react';

const SymptomsDiseases = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const diseaseScrollRef = useRef<HTMLDivElement>(null);
  const [diseaseScrollProgress, setDiseaseScrollProgress] = useState(0);

  const handleSymptomScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress);
    }
  };

  const handleDiseaseScroll = () => {
    if (diseaseScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = diseaseScrollRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setDiseaseScrollProgress(progress);
    }
  };

  useEffect(() => {
    handleSymptomScroll();
    handleDiseaseScroll();
  }, []);

    const symptoms = [
      { name: 'Fever', icon: <Thermometer className="w-8 h-8 text-[#FF6B6B]" /> },
      { name: 'Heart attack', icon: <HeartPulse className="w-8 h-8 text-[#E53E3E]" /> },
      { name: 'Pregnancy', icon: <UserRound className="w-8 h-8 text-[#11799B]" /> },
      { name: 'High blood pressure', icon: <Activity className="w-8 h-8 text-[#2B6CB0]" /> },
      { name: 'Breathlessness', icon: <Wind className="w-8 h-8 text-[#4A5568]" /> },
      { name: 'Diarrhea', icon: <Droplet className="w-8 h-8 text-[#718096]" /> },
      { name: 'Hairfall', icon: <Search className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Anxiety/Depression', icon: <BrainCircuit className="w-8 h-8 text-[#5A67D8]" /> },
      { name: 'Cough', icon: <Wind className="w-8 h-8 text-[#FFADAD]" /> },
      { name: 'Backache', icon: <Activity className="w-8 h-8 text-[#BDB2FF]" /> },
      { name: 'Headache', icon: <BrainCircuit className="w-8 h-8 text-[#CAFFBF]" /> },
      { name: 'Stomach Pain', icon: <AlertTriangle className="w-8 h-8 text-[#FFD6A5]" /> },
    ];

    const diseases = [
      { name: 'Dengue fever', icon: <Bug className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Typhoid Fever', icon: <Waves className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Piles', icon: <ShieldAlert className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Gastritis', icon: <AlertTriangle className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Hernia', icon: <Stethoscope className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Vaginal Infection', icon: <UserRound className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Migraine', icon: <Zap className="w-8 h-8 text-[#11799B]" /> },
      { name: 'TB', icon: <Wind className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Diabetes', icon: <Activity className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Pneumonia', icon: <Wind className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Malaria', icon: <Bug className="w-8 h-8 text-[#11799B]" /> },
      { name: 'Flu', icon: <Thermometer className="w-8 h-8 text-[#11799B]" /> },
    ];

  return (
    <section className="bg-white py-10 overflow-hidden">
      <div className="container px-4 sm:px-0">
        {/* Symptoms Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[20px] font-bold text-[#333333]">Symptoms</h2>
            <a 
              href="/symptoms" 
              className="text-[#333333] text-[16px] font-medium flex items-center hover:text-[#11799B] transition-all"
            >
              View all <ChevronRight className="w-5 h-5 ml-1" />
            </a>
          </div>

            <div 
              ref={scrollRef}
              onScroll={handleSymptomScroll}
              className="flex overflow-x-auto gap-x-6 pb-6 touch-pan-x scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {symptoms.map((symptom, index) => (
                <a 
                  key={index} 
                  href={`/symptoms/${symptom.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group flex flex-col items-center text-center min-w-[90px]"
                >
                  <div className="w-[72px] h-[72px] flex items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-gray-100 group-hover:border-[#11799B] group-hover:shadow-md transition-all duration-300">
                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                      {symptom.icon}
                    </div>
                  </div>
                  <span className="mt-3 text-[13px] font-medium text-[#11799B] leading-tight px-1 group-hover:underline">
                    {symptom.name}
                  </span>
                </a>
              ))}
            </div>

          {/* Progress Indicator */}
          <div className="w-full max-w-[200px] mx-auto h-[3px] bg-gray-200 rounded-full mt-4 relative overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-[#718096] transition-all duration-150 ease-out rounded-full"
              style={{ 
                width: '40%', 
                left: `${scrollProgress * 0.6}%` 
              }}
            />
          </div>
        </div>

        {/* Diseases Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[20px] font-bold text-[#333333]">Diseases</h2>
            <a 
              href="/diseases" 
              className="text-[#333333] text-[16px] font-medium flex items-center hover:text-[#11799B] transition-all"
            >
              View all <ChevronRight className="w-5 h-5 ml-1" />
            </a>
          </div>

            <div 
              ref={diseaseScrollRef}
              onScroll={handleDiseaseScroll}
              className="flex overflow-x-auto gap-x-6 pb-6 touch-pan-x scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {diseases.map((disease, index) => (
                <a 
                  key={index} 
                  href={`/diseases/${disease.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group flex flex-col items-center text-center min-w-[90px]"
                >
                  <div className="w-[72px] h-[72px] flex items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-gray-100 group-hover:border-[#11799B] group-hover:shadow-md transition-all duration-300">
                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                      {disease.icon}
                    </div>
                  </div>
                  <span className="mt-3 text-[13px] font-medium text-[#11799B] leading-tight px-1 group-hover:underline">
                    {disease.name}
                  </span>
                </a>
              ))}
            </div>

          {/* Progress Indicator */}
          <div className="w-full max-w-[200px] mx-auto h-[3px] bg-gray-200 rounded-full mt-4 relative overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-[#718096] transition-all duration-150 ease-out rounded-full"
              style={{ 
                width: '40%', 
                left: `${diseaseScrollProgress * 0.6}%` 
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SymptomsDiseases;

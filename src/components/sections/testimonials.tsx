"use client";

import React from 'react';
import { ThumbsUp, Star } from 'lucide-react';

interface Testimonial {
  name: string;
  text: string;
  status: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Irfan Muddassir",
    text: "It is really good initiative to connect with health care personals. If you feel a need for help then helpline is there to take care of it. overall very good experience.",
    status: "Good",
    rating: 5,
  },
  {
    name: "Umair Ali",
    text: "I got late on my appointment, but after 10 minutes, the doctor called me and prescribed medicines, which is far better than appointing physically and waiting!",
    status: "Good",
    rating: 5,
  },
  {
    name: "Misbah Khan",
    text: "My first appointment today.It was a very smooth experience and the skin specialist was very helpful and professional experiences so far facility is also very good.",
    status: "Satisfied",
    rating: 5,
  },
  {
    name: "Irfan Muddassir",
    text: "It is really good initiative to connect with health care personals. If you feel a need for help then helpline is there to take care of it. overall very good experience.",
    status: "Good",
    rating: 5,
  },
  {
    name: "Umair Ali",
    text: "I got late on my appointment, but after 10 minutes, the doctor called me and prescribed medicines, which is far better than appointing physically and waiting!",
    status: "Good",
    rating: 5,
  },
  {
    name: "Misbah Khan",
    text: "My first appointment today.It was a very smooth experience and the skin specialist was very helpful and professional experiences so far facility is also very good.",
    status: "Satisfied",
    rating: 5,
  },
  {
    name: "Irfan Muddassir",
    text: "It is really good initiative to connect with health care personals. If you feel a need for help then helpline is there to take care of it. overall very good experience.",
    status: "Good",
    rating: 5,
  },
  {
    name: "Umair Ali",
    text: "I got late on my appointment, but after 10 minutes, the doctor called me and prescribed medicines, which is far better than appointing physically and waiting!",
    status: "Good",
    rating: 5,
  },
  {
    name: "Misbah Khan",
    text: "My first appointment today.It was a very smooth experience and the skin specialist was very helpful and professional experiences so far facility is also very good.",
    status: "Satisfied",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-[40px] w-full">
      <div className="container max-w-[1200px] mx-auto px-4">
        <h2 className="text-[20px] font-bold text-[#333333] mb-6">MediHelp Users</h2>
        
        <div className="flex overflow-x-auto gap-4 pb-6 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {testimonials.map((testimonial, index) => (
            <div 
              key={`${testimonial.name}-${index}`}
              className="flex-shrink-0 w-[300px] md:w-[380px] bg-white border border-[#EEEEEE] rounded-[8px] flex flex-col justify-between overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.05)] snap-start"
            >
              <div className="p-[15px] flex flex-col h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center justify-center w-[32px] h-[32px] bg-[#004E69] rounded-[4px]">
                    <ThumbsUp className="text-white w-4 h-4" />
                  </div>
                  <h4 className="text-[15px] font-semibold text-[#333333]">
                    {testimonial.name}
                  </h4>
                </div>
                
                <p className="text-[14px] text-[#666666] leading-[1.6] line-clamp-4 flex-grow">
                  {testimonial.text}
                </p>
              </div>

              <div className="bg-[#FEEDDF] px-[15px] py-[10px] flex justify-between items-center mt-auto border-t border-[#EEEEEE]">
                <span className="text-[13px] font-medium text-[#333333]">
                  {testimonial.status}
                </span>
                <div className="flex gap-[2px]">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3.5 h-3.5 ${i < testimonial.rating ? 'fill-[#F9A825] text-[#F9A825]' : 'text-[#CCCCCC]'}`} 
                    />
                  ))}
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

export default Testimonials;
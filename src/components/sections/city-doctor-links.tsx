"use client";

import React from 'react';

const CityDoctorLinks = () => {
  const citiesData = [
    {
      title: "Dhaka",
      links: [
        "Best Dermatologist in Dhaka",
        "Best Gynecologist in Dhaka",
        "Best Psychiatrist in Dhaka",
        "Best Gastroenterologist in Dhaka",
        "Best Urologist in Dhaka",
        "Best General Practitioner in Dhaka",
        "Best Psychologist in Dhaka",
        "Best General Physician in Dhaka",
        "Best Neurologist in Dhaka",
        "Best Nutritionist in Dhaka",
      ],
    },
    {
      title: "Chittagong",
      links: [
        "Best Dermatologist in Chittagong",
        "Best Gynecologist in Chittagong",
        "Best Psychiatrist in Chittagong",
        "Best Gastroenterologist in Chittagong",
        "Best Urologist in Chittagong",
        "Best General Physician in Chittagong",
        "Best Neurologist in Chittagong",
        "Best Endocrinologist in Chittagong",
        "Best Pediatrician in Chittagong",
        "Best Orthopedic Surgeon in Chittagong",
      ],
    },
    {
      title: "Sylhet",
      links: [
        "Best Psychologist in Sylhet",
        "Best Dermatologist in Sylhet",
        "Best Gynecologist in Sylhet",
        "Best Psychiatrist in Sylhet",
        "Best Urologist in Sylhet",
        "Best Gastroenterologist in Sylhet",
        "Best Neuro Surgeon in Sylhet",
        "Best Neurologist in Sylhet",
        "Best General Surgeon in Sylhet",
        "Best Orthopedic Surgeon in Sylhet",
      ],
    },
    {
      title: "Other Cities in Bangladesh",
      links: [
        "Best Orthopedic Surgeon in Gazipur",
        "Best Gastroenterologist in Gazipur",
        "Best Dermatologist in Gazipur",
        "Best Dermatologist in Narayanganj",
        "Best Neuro Physician in Gazipur",
        "Best Gynecologist in Gazipur",
        "Best Psychiatrist in Gazipur",
        "Best Gynecologist in Rajshahi",
        "Best Pediatrician in Gazipur",
        "Best Dermatologist in Khulna",
      ],
    },
  ];

  return (
    <section className="bg-white py-10 md:py-[40px] border-b border-[#EEEEEE]">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4">
          {citiesData.map((column, colIdx) => (
            <div key={colIdx}>
              <h3 className="text-[#333333] font-bold text-[14px] leading-[1.2] mb-4">
                {column.title}
              </h3>
              <ul className="space-y-[10px]">
                {column.links.map((linkText, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href="#"
                      className="text-[#666666] text-[12px] leading-[1.4] transition-colors duration-300 hover:text-[#11799B] block"
                    >
                      {linkText}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CityDoctorLinks;

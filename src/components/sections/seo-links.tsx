"use client";

import React from 'react';

const SEOLinks = () => {
  const cities = [
    {
      name: 'Dhaka',
      links: [
        'Best Dermatologist in Dhaka',
        'Best Gynecologist in Dhaka',
        'Best Psychiatrist in Dhaka',
        'Best Gastroenterologist in Dhaka',
        'Best Urologist in Dhaka',
        'Best General Practitioner in Dhaka',
        'Best Psychologist in Dhaka',
        'Best General Physician in Dhaka',
        'Best Neurologist in Dhaka',
        'Best Nutritionist in Dhaka',
      ],
    },
    {
      name: 'Chittagong',
      links: [
        'Best Dermatologist in Chittagong',
        'Best Gynecologist in Chittagong',
        'Best Psychiatrist in Chittagong',
        'Best Gastroenterologist in Chittagong',
        'Best Urologist in Chittagong',
        'Best General Physician in Chittagong',
        'Best Neurologist in Chittagong',
        'Best Endocrinologist in Chittagong',
        'Best Pediatrician in Chittagong',
        'Best Orthopedic Surgeon in Chittagong',
      ],
    },
    {
      name: 'Sylhet',
      links: [
        'Best Psychologist in Sylhet',
        'Best Dermatologist in Sylhet',
        'Best Gynecologist in Sylhet',
        'Best Psychiatrist in Sylhet',
        'Best Urologist in Sylhet',
        'Best Gastroenterologist in Sylhet',
        'Best Neuro Surgeon in Sylhet',
        'Best Neurologist in Sylhet',
        'Best General Surgeon in Sylhet',
        'Best Orthopedic Surgeon in Sylhet',
      ],
    },
    {
      name: 'Other Cities',
      links: [
        'Best Orthopedic Surgeon in Khulna',
        'Best Gastroenterologist in Rajshahi',
        'Best Dermatologist in Barisal',
        'Best Dermatologist in Rangpur',
        'Best Neuro Physician in Comilla',
        'Best Gynecologist in Mymensingh',
        'Best Psychiatrist in Gazipur',
        'Best Gynecologist in Narayanganj',
        'Best Pediatrician in Savar',
        'Best Dermatologist in Bogra',
      ],
    },
  ];

  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="container mx-auto max-w-[1200px] px-4 lg:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cities.map((city, idx) => (
            <div key={idx}>
              <h3 className="text-[14px] font-bold text-[#333333] mb-4 uppercase tracking-wider">
                {city.name}
              </h3>
              <ul className="space-y-2">
                {city.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href="#"
                      className="text-[12px] text-[#666666] hover:text-[#11799B] transition-colors"
                    >
                      {link}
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

export default SEOLinks;

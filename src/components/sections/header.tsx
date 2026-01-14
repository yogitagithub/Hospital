"use client";

import React, { useState } from 'react';
import { ChevronDown, Phone, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Find Doctors',
      href: '#',
      dropdown: [
        { name: 'Dermatologist', href: '#' },
        { name: 'Gynecologist', href: '#' },
        { name: 'Psychiatrist', href: '#' },
        { name: 'Psychologist', href: '#' },
        { name: 'Urologist', href: '#' },
        { name: 'General Physician', href: '#' },
        { name: 'Gastroenterologist', href: '#' },
        { name: 'Pediatrician', href: '#' },
        { name: 'All Specialities', href: '#' },
      ],
    },
    {
      label: 'Hospitals',
      href: '#',
      dropdown: [
        { name: 'Hospitals in Dhaka', href: '#' },
        { name: 'Hospitals in Chittagong', href: '#' },
        { name: 'Hospitals in Sylhet', href: '#' },
        { name: 'All Hospitals (City wise)', href: '#' },
      ],
    },
    { label: 'Surgeries', href: '#' },
    {
      label: 'Medicines',
      href: '#',
      dropdown: [
        { name: 'All Medicines', href: '#' },
        { name: 'Medicine Delivery', href: '#' },
      ],
    },
    { label: 'Shop', href: '#' },
    {
      label: 'Labs',
      href: '#',
      dropdown: [
        { name: 'Popular Lab', href: '#' },
        { name: 'Labaid Lab', href: '#' },
        { name: 'Ibn Sina Lab', href: '#' },
        { name: 'All Labs', href: '#' },
      ],
    },
    { label: 'Health Hub', href: '#' },
    { label: 'Forum', href: '#' },
    { label: 'Join as Doctor', href: '#' },
  ];

  return (
    <header id="header" className="sticky top-0 z-50 w-full bg-white border-b border-border nav-shadow">
      <div className="container px-4 lg:px-2 mx-auto max-w-[1200px]">
        <div className="flex items-center justify-between h-[65px]">
          {/* Logo Section */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-2" aria-label="MediHelp Logo">
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/pdf-2.pdf_20251222_124313_0000-1766387618824.png?width=1200&height=300&resize=contain" 
                alt="MediHelp Logo" 
                className="h-14 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0.5">
            {navigationItems.map((item, index) => (
              <div key={index} className="relative group px-1">
                {item.dropdown ? (
                  <div className="relative">
                    <button className="flex items-center gap-1 py-5 px-2 text-[13px] font-medium text-[#333333] hover:text-[#11799B] transition-colors whitespace-nowrap cursor-default">
                      {item.label}
                      <ChevronDown className="w-3 h-3 text-[#666666]" />
                    </button>
                    <div className="absolute left-0 top-full hidden group-hover:block w-56 bg-white border border-border shadow-lg rounded-sm py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      {item.dropdown.map((sub, sIndex) => (
                        <a
                          key={sIndex}
                          href={sub.href}
                          className="block px-4 py-2 text-[13px] text-[#333333] hover:bg-slate-50 hover:text-[#11799B] transition-colors"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="block py-5 px-2 text-[13px] font-medium text-[#333333] hover:text-[#11799B] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <a 
              href="tel:03111222398" 
              className="bg-[#004E69] text-white p-2 rounded-sm hover:bg-[#11799B] transition-colors flex items-center justify-center"
              aria-label="Call MediHelp"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="#"
              className="hidden sm:block border border-[#004E69] text-[#004E69] px-5 py-1.5 rounded-sm font-medium text-[13px] hover:bg-[#004E69] hover:text-white transition-standard"
            >
              Login
            </a>

            <button
              className="lg:hidden p-1 text-[#333333]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border absolute top-full left-0 w-full max-h-[calc(100vh-65px)] overflow-y-auto z-50">
          <div className="px-4 py-4 space-y-4">
            {navigationItems.map((item, index) => (
              <div key={index} className="space-y-2">
                {item.dropdown ? (
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-[#333333] pb-1 border-b border-gray-100">
                      {item.label}
                    </span>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
                      {item.dropdown.map((sub, sIndex) => (
                        <a
                          key={sIndex}
                          href={sub.href}
                          className="text-[13px] text-[#666666] hover:text-[#11799B]"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="block text-[14px] font-bold text-[#333333] py-2 border-b border-gray-100"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
            <div className="pt-2">
              <a
                href="#"
                className="block w-full text-center border border-[#004E69] text-[#004E69] py-2.5 rounded-sm font-semibold"
              >
                Login
              </a>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .nav-shadow {
          box-shadow: 0 .125rem .3rem -.0625rem rgba(0, 0, 0, .03), 0 .275rem .75rem -.0625rem rgba(0, 0, 0, .06);
        }
      `}</style>
    </header>
  );
};

export default Header;

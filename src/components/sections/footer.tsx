import React from 'react';
import { ShieldCheck, Banknote, Headphones, Lock, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#004E69] text-white pt-10 pb-6 font-sans">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Top Section: App Download and Social Media */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Download App */}
          <div>
            <h3 className="text-[14px] font-bold mb-4">Download MediHelp App</h3>
            <div className="flex flex-wrap gap-3">
              <a 
                href="#" 
                className="inline-block transition-opacity hover:opacity-80"
                aria-label="Download on Google Play"
              >
                <div className="bg-black rounded-[5px] flex items-center px-3 py-1.5 border border-gray-600 min-w-[135px]">
                  <svg viewBox="0 0 512 512" width="24" height="24" className="mr-2">
                    <path fill="#4DB6AC" d="M101.5 44.5L256 199 101.5 353.5c-6.1-5.1-10.5-12.7-10.5-21.5V66c0-8.8 4.4-16.4 10.5-21.5z" />
                    <path fill="#FF7043" d="M362.5 256L101.5 44.5c-2.4 2-4.4 4.5-5.9 7.3L256 212.4l106.5 43.6z" />
                    <path fill="#FFEB3B" d="M362.5 256L256 212.4l-11.4 11.4 11.4 11.4L362.5 256z" />
                    <path fill="#42A5F5" d="M362.5 256l-106.5 43.6L95.6 460.2c1.5 2.8 3.5 5.3 5.9 7.3L362.5 256z" />
                    <path fill="#F44336" d="M410.5 234.5L362.5 256l48 21.5c8.8-5.1 14.5-14.7 14.5-25.5s-5.7-20.4-14.5-25.5z" />
                  </svg>
                  <div>
                    <div className="text-[9px] uppercase leading-none">Get it on</div>
                    <div className="text-[14px] font-bold leading-tight">Google Play</div>
                  </div>
                </div>
              </a>
              <a 
                href="#" 
                className="inline-block transition-opacity hover:opacity-80"
                aria-label="Download on App Store"
              >
                <div className="bg-black rounded-[5px] flex items-center px-3 py-1.5 border border-gray-600 min-w-[135px]">
                  <svg viewBox="0 0 384 512" width="22" height="22" className="mr-2 fill-white">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-48.7-22.7-84.5-22.7-46.9 0-90.3 26.4-114.4 68.2-46.9 81.3-12.2 202.6 33 268 22.1 32.1 48.7 67.8 83.1 66.5 33.3-1.3 46.1-21.2 86.4-21.2 40.3 0 52.1 21.2 86.4 19.9 35.5-1.3 58.7-32.1 80.8-64.2 25.5-37.1 36.1-73 36.5-74.9-1-0.2-70.3-26.9-70.5-107.4zM232 56.9c16.3-19.1 27.2-45.7 24.2-72.3-22.9 0.9-50.6 15.2-67 34.4-14.7 17.2-27.6 44.5-24.6 70.4 25.4 2 51.1-13.3 67.4-32.5z" />
                  </svg>
                  <div>
                    <div className="text-[9px] leading-none">Available on the</div>
                    <div className="text-[14px] font-bold leading-tight">App Store</div>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-[14px] font-bold mb-4">Follow Us</h3>
            <div className="flex gap-2">
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#467E91] rounded-sm hover:bg-opacity-80 transition-standard">
                <Twitter className="w-5 h-5 fill-white text-white" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#467E91] rounded-sm hover:bg-opacity-80 transition-standard">
                <Facebook className="w-5 h-5 fill-white text-white" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#467E91] rounded-sm hover:bg-opacity-80 transition-standard">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#467E91] rounded-sm hover:bg-opacity-80 transition-standard">
                <Youtube className="w-5 h-5 fill-white text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#0b5c77] mb-8"></div>

        {/* Core Values Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <ShieldCheck className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-[15px] font-semibold leading-tight">PMC Verified Doctors</h4>
              <p className="text-[12px] text-white/80 mt-1">Authentic & updated information</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <Banknote className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-[15px] font-semibold leading-tight">Money back guarantee</h4>
              <p className="text-[12px] text-white/80 mt-1">We return money within 48 hours</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <Headphones className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-[15px] font-semibold leading-tight">15/7 customer support</h4>
              <p className="text-[12px] text-white/80 mt-1">Well-trained & Supportive team</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <Lock className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-[15px] font-semibold leading-tight">Secure online payment</h4>
              <p className="text-[12px] text-white/80 mt-1">We possess SSL / Secure certificate</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#0b5c77] mb-6"></div>

        {/* Bottom Links and Copyright */}
        <div className="flex flex-col items-center">
          <div className="mb-6">
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/pdf-2.pdf_20251222_124313_0000-1766387618824.png?width=1200&height=300&resize=contain" 
              alt="MediHelp Logo" 
              className="h-14 w-auto object-contain brightness-0 invert"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4 text-[13px]">
            <a href="#" className="hover:underline">Terms & Policies</a>
            <a href="#" className="hover:underline">About Us</a>
            <a href="#" className="hover:underline">Doctors</a>
            <a href="#" className="hover:underline">All Cities</a>
            <a href="#" className="hover:underline">All Doctors</a>
          </div>
          <p className="text-[12px] text-white/70 text-center">
            Copyrights @ MediHelp Inc. All rights reserved since 2016 - 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
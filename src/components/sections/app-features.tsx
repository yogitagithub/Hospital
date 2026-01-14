import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';

const AppFeatures = () => {
  return (
    <section className="w-full bg-white font-sans overflow-hidden">
      {/* Why MediHelp? Section */}
      <div className="container mx-auto max-w-[1200px] px-4 pt-12 pb-8">
        <h2 className="text-[#333333] text-[22px] font-semibold mb-8 leading-[1.4]">Why MediHelp?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
          {/* Left Column: List items */}
          <div className="flex flex-col gap-12 order-2 md:order-1">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#E0F2F3] flex items-center justify-center text-[#01A4B7] font-semibold text-lg">
                1
              </div>
              <div>
                <h3 className="text-[#333333] text-[15px] font-semibold leading-tight">PMC Verified Doctors</h3>
                <p className="text-[#666666] text-[14px]">16,000+ Doctors Available</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#E0F2F3] flex items-center justify-center text-[#01A4B7] font-semibold text-lg">
                2
              </div>
              <div>
                <h3 className="text-[#333333] text-[15px] font-semibold leading-tight">15/7 Customer Support Well</h3>
                <p className="text-[#666666] text-[14px]">Trained & Supportive Team</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#E0F2F3] flex items-center justify-center text-[#01A4B7] font-semibold text-lg">
                3
              </div>
              <div>
                <h3 className="text-[#333333] text-[15px] font-semibold leading-tight">Secure Online Payments</h3>
                <p className="text-[#666666] text-[14px]">SSL-encrypted</p>
              </div>
            </div>
          </div>

          {/* Center Column: Phone Mockup */}
          <div className="flex justify-center order-1 md:order-2">
            <div className="relative w-[280px] h-[580px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/app-final-gif-24.gif"
                alt="MediHelp App Interface Mockup"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Right Column: Google Rating */}
          <div className="flex justify-center md:justify-end order-3">
            <div className="flex items-center gap-3">
              <div className="w-[50px] h-[50px] relative">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/google-logo-25.avif"
                  alt="Google Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-[18px] font-bold text-[#333333]">4.5</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < 4 ? "fill-[#F1C40F] text-[#F1C40F]" : "fill-[#E5E7EB] text-[#E5E7EB]"} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Are You A Doctor Banner */}
      <div className="w-full bg-[#E0F2F3] mt-8 mb-12">
        <div className="container mx-auto max-w-[1200px] px-4 py-8 flex flex-col md:flex-row items-center justify-between">
          <div className="hidden md:block w-1/3">
            <div className="relative w-full h-[150px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/app-26.avif" 
                alt="Are you a doctor?"
                fill
                className="object-contain opacity-60"
              />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-[#004F71] text-[20px] font-bold mb-1">Are You A Doctor?</h2>
            <p className="text-[#333333] text-[15px]">Get Connected with Us through the Connect App.</p>
          </div>
          <div>
            <Link 
              href="#/download-app"
              className="bg-[#004F71] text-white px-8 py-2.5 rounded-[4px] font-semibold text-[15px] hover:opacity-90 transition-opacity inline-block"
            >
              Download Now
            </Link>
          </div>
        </div>
      </div>

      {/* App Download Promo Banner */}
      <div className="container mx-auto max-w-[1200px] px-4 mb-16">
        <div className="bg-[#E0F2F3] rounded-[12px] flex flex-col md:flex-row items-center overflow-hidden">
          <div className="w-full md:w-1/2 p-0 md:pl-12 pt-8 md:pt-0">
            <div className="relative w-full h-[250px] md:h-[350px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/app-26.avif"
                alt="MediHelp Mobile App"
                fill
                className="object-contain object-bottom md:object-left-bottom"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2 p-8 md:p-12">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#004F71] w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl">M</div>
                <span className="text-[#004F71] text-[24px] font-extrabold tracking-tight">MEDIHELP</span>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-[#004F71] text-[15px]">
                  <span className="text-[#01A4B7]">✓</span> Download the app
                </li>
                <li className="flex items-center gap-2 text-[#004F71] text-[15px]">
                  <span className="text-[#01A4B7]">✓</span> Book Appointment
                </li>
                <li className="flex items-center gap-2 text-[#004F71] text-[15px]">
                  <span className="text-[#01A4B7]">✓</span> Consult with Doctor
                </li>
              </ul>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Link href="https://play.google.com/store/apps/details?id=pk.medihelp.medihelpapp" className="block w-[135px] h-[40px] relative transition-transform hover:scale-105">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9b8cd4bf-a8cf-40e1-beb5-521b444232e0-marham-pk/assets/images/google-logo-25.avif" 
                  alt="Get it on Google Play"
                  fill
                  className="object-contain"
                />
              </Link>
              <Link href="https://apps.apple.com/pk/app/medihelp-find-a-doctor/id1145025732" className="block w-[135px] h-[40px] relative transition-transform hover:scale-105">
                <div className="w-full h-full bg-black rounded-[6px] flex items-center justify-center px-3">
                  <span className="text-white text-[11px] font-medium leading-tight">Available on the<br/><span className="text-[16px] font-bold">App Store</span></span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppFeatures;
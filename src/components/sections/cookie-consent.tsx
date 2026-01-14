"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "true");
    setIsVisible(false);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md bg-[#333d42] text-white p-6 rounded-xl shadow-2xl z-[9999] animate-in fade-in slide-in-from-bottom-5 duration-500">
      <button
        onClick={handleClose}
        className="absolute top-3 right-3 text-white/60 hover:text-white transition-colors"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="space-y-4 pt-2">
        <p className="text-sm md:text-base leading-relaxed text-center font-light">
          We use necessary cookies to make our site work for you. By using our site, you acknowledge that you have understood our{" "}
          <a href="#" className="underline decoration-1 underline-offset-4 hover:text-[#19a7ce] transition-colors">
            Cookie Policy
          </a>
        </p>
        
        <div className="flex justify-center">
          <button
            onClick={handleAccept}
            className="bg-[#19a7ce] hover:bg-[#148caf] text-white px-10 py-2.5 rounded-lg text-lg font-medium transition-all transform active:scale-95"
          >
            I Agree
          </button>
        </div>
      </div>
    </div>
  );
}

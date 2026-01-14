"use client";

import React, { useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const phoneNumber = "923111222333";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;
  const constraintsRef = useRef(null);

  return (
    <>
      <div 
        ref={constraintsRef} 
        className="fixed inset-0 pointer-events-none z-[9999]" 
      />
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-[9999] pointer-events-auto"
        initial={{ x: 0, y: 0 }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group relative cursor-grab active:cursor-grabbing border-2 border-white/20"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle size={32} fill="currentColor" className="text-white" />
          <span className="absolute right-full mr-4 bg-white text-gray-800 px-3 py-1 rounded-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none border border-gray-100">
            How can we help you?
          </span>
        </a>
      </motion.div>
    </>
  );
}

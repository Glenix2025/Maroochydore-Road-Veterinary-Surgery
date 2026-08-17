import React, { useState } from 'react';
import { Sparkles, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/faqData';

export const IntroBanner: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto pt-6 pb-3 text-center">
      {/* Small Badge */}
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#2E6E7E] border border-[#DCD3C1] text-xs font-semibold uppercase tracking-wider mb-2.5 shadow-2xs">
        <Sparkles className="w-3.5 h-3.5 text-[#2E6E7E]" />
        <span>Virtual Clinic Assistant</span>
      </div>

      {/* Main Intro Title */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6E7E] tracking-tight mb-2">
        How can we help your pet today?
      </h2>

      {/* Reassuring Short Intro Line */}
      <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
        I'm our clinic's AI assistant, here to answer your questions about our surgical and diagnostic services, opening hours, vaccinations, and care policies.
      </p>

      {/* Quick Clinic Micro-Pills */}
      <div className="mt-3.5 flex items-center justify-center flex-wrap gap-2 text-xs text-gray-600">
        <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-[#DCD3C1] shadow-2xs">
          <MapPin className="w-3.5 h-3.5 text-[#2E6E7E]" />
          <span>184 Maroochydore Rd, Maroochydore</span>
        </span>
        <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-[#DCD3C1] shadow-2xs">
          <Clock className="w-3.5 h-3.5 text-[#2E6E7E]" />
          <span>Mon-Fri 8:30am-5pm | Sat 8:30am-12:30pm</span>
        </span>
        <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] text-[#2E6E7E] px-3 py-1 rounded-full border border-[#DCD3C1] shadow-2xs font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2E6E7E]" />
          <span>Verified Clinic Knowledge Base</span>
        </span>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Calendar, Phone, AlertTriangle, BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/faqData';

interface HeaderProps {
  onOpenEmergency: () => void;
  onOpenFaqExplorer: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEmergency, onOpenFaqExplorer }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#DCD3C1] shadow-xs shrink-0 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3 sm:gap-4 text-left w-full md:w-auto justify-between md:justify-start">
          <a href="#" className="flex items-center gap-3 sm:gap-4 group">
            {!logoError ? (
              <img
                src={CLINIC_INFO.logoColor}
                alt="Maroochydore Road Veterinary Surgery Logo"
                className="h-11 sm:h-13 w-auto object-contain max-w-[180px] sm:max-w-[210px]"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-[#2E6E7E] text-white flex items-center justify-center font-bold text-xl shadow-xs">
                🐾
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg text-[#2E6E7E] leading-tight tracking-tight">
                {CLINIC_INFO.name}
              </span>
              <span className="text-xs sm:text-sm italic text-gray-500">
                "{CLINIC_INFO.tagline}"
              </span>
            </div>
          </a>

          {/* Mobile Quick Action Pill */}
          <div className="flex md:hidden items-center gap-1.5">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="p-2 rounded-full bg-[#2E6E7E]/10 text-[#2E6E7E] hover:bg-[#2E6E7E]/20 transition-colors"
              title="Call Clinic"
              aria-label="Call (07) 5443 2099"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenEmergency}
              className="p-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              title="Emergency Info"
              aria-label="Emergency Info"
            >
              <AlertTriangle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto justify-end flex-wrap">
          {/* FAQ Knowledge Base Button */}
          <button
            onClick={onOpenFaqExplorer}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#2E6E7E] bg-[#F4EFE6] hover:bg-[#EBE2D4] border border-[#DCD3C1] rounded-full transition-colors"
            title="Browse all 21 verified clinic FAQs"
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Browse FAQs</span>
          </button>

          {/* Pet Portal Link */}
          <a
            href={CLINIC_INFO.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 border border-[#2E6E7E] text-[#2E6E7E] px-4 sm:px-5 py-2 rounded-full font-medium text-xs sm:text-sm hover:bg-[#2E6E7E]/5 transition-colors"
            title="Access pet medical records online"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Pet Portal</span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>

          {/* Direct Phone Call */}
          <a
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 hover:text-[#2E6E7E] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#2E6E7E]" />
            <span>{CLINIC_INFO.phone}</span>
          </a>

          {/* Book Appointment CTA (Primary theme button) */}
          <a
            href={CLINIC_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#2E6E7E] text-white px-4 sm:px-5 py-2 rounded-full font-medium hover:bg-[#245864] transition-colors text-xs sm:text-sm shadow-xs ml-auto md:ml-0 active:scale-98"
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Book Appointment</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>
        </div>
      </div>
    </header>
  );
};

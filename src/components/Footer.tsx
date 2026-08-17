import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  BookOpen
} from 'lucide-react';
import { CLINIC_INFO } from '../data/faqData';

interface FooterProps {
  onOpenEmergency: () => void;
  onOpenFaqExplorer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEmergency, onOpenFaqExplorer }) => {
  return (
    <footer className="mt-auto bg-white border-t border-[#DCD3C1] px-4 sm:px-8 py-6 shrink-0 transition-colors">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Main Footer Links & Info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] text-gray-600">
          {/* Clinic Contact Pill Row */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <a
              href={CLINIC_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#2E6E7E] transition-colors"
            >
              <span>📍</span>
              <span>184 Maroochydore Road, Maroochydore, QLD 4558</span>
            </a>
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-[#2E6E7E] font-medium transition-colors"
            >
              <span>📞</span>
              <span>(07) 5443 2099</span>
            </a>
            <a
              href={`mailto:${CLINIC_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-[#2E6E7E] transition-colors"
            >
              <span>✉️</span>
              <span>info@maroochyrdvet.com.au</span>
            </a>
          </div>

          {/* Emergency & Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-red-600">After Hours Emergency?</span>
              <a
                href={CLINIC_INFO.emergencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#2E6E7E] hover:text-[#245864] font-medium"
              >
                Contact AES Tanawha
              </a>
            </div>
            <span>•</span>
            <button
              onClick={onOpenFaqExplorer}
              className="text-[#2E6E7E] hover:underline font-medium cursor-pointer"
            >
              Browse 21 FAQs
            </button>
          </div>
        </div>

        {/* Bottom Sub-row */}
        <div className="pt-3 border-t border-[#DCD3C1]/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">{CLINIC_INFO.name}</span>
            <span>•</span>
            <span className="italic text-[#2E6E7E]">"{CLINIC_INFO.tagline}"</span>
          </div>
          <div>
            <span>Mon-Fri: 8:30am - 5:00pm | Sat: 8:30am - 12:30pm | Sun: Closed</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

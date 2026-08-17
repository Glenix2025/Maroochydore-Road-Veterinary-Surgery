import React from 'react';
import { Clock, MapPin, Calendar, AlertTriangle, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/faqData';

interface ClinicInfoCardsProps {
  onAskQuestion: (question: string) => void;
  onOpenEmergency: () => void;
}

export const ClinicInfoCards: React.FC<ClinicInfoCardsProps> = ({
  onAskQuestion,
  onOpenEmergency
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Hours & Emergency */}
        <div className="p-4 rounded-2xl bg-white border border-[#DCD3C1] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#2E6E7E] font-semibold text-sm mb-2">
              <Clock className="w-4 h-4" />
              <span>Hours & Emergency</span>
            </div>
            <div className="text-xs text-gray-600 space-y-1">
              <p><span className="font-medium text-gray-800">Mon–Fri:</span> 8:30am – 5:00pm</p>
              <p><span className="font-medium text-gray-800">Saturday:</span> 8:30am – 12:30pm</p>
              <p><span className="font-medium text-gray-800">Sunday:</span> Closed</p>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#DCD3C1]/50 flex items-center justify-between">
            <button
              onClick={onOpenEmergency}
              className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Emergency info</span>
            </button>
            <button
              onClick={() => onAskQuestion('What are your opening hours?')}
              className="text-xs text-[#2E6E7E] hover:underline font-medium cursor-pointer"
            >
              Ask hours
            </button>
          </div>
        </div>

        {/* Card 2: Location & Visiting Guidelines */}
        <div className="p-4 rounded-2xl bg-white border border-[#DCD3C1] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#2E6E7E] font-semibold text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>Location & Visiting</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              184 Maroochydore Rd. Dogs on leash, cats in carrier. Drop-off appointments available.
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#DCD3C1]/50 flex items-center justify-between">
            <a
              href={CLINIC_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#2E6E7E] hover:underline flex items-center gap-1"
            >
              <span>Directions</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              onClick={() => onAskQuestion('What should I know before bringing my pet in?')}
              className="text-xs text-[#2E6E7E] hover:underline font-medium cursor-pointer"
            >
              Visit rules
            </button>
          </div>
        </div>

        {/* Card 3: Online Bookings & Records */}
        <div className="p-4 rounded-2xl bg-white border border-[#DCD3C1] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#2E6E7E] font-semibold text-sm mb-2">
              <Calendar className="w-4 h-4" />
              <span>Bookings & Records</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Schedule appointments online or access vaccination & medical history via Pet Portal.
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#DCD3C1]/50 flex items-center justify-between">
            <a
              href={CLINIC_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#2E6E7E] hover:underline flex items-center gap-1"
            >
              <span>Book Online</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={CLINIC_INFO.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-600 hover:text-[#2E6E7E] hover:underline font-medium"
            >
              Pet Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { X, AlertTriangle, Phone, MapPin, ExternalLink, ShieldAlert, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/faqData';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150">
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-[#DCD3C1] overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Urgent Header */}
        <div className="px-6 py-4 bg-red-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-white/20 text-white animate-pulse">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">Urgent Pet Emergency</h2>
              <p className="text-xs text-white/90">Immediate veterinary contact & after-hours care</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4">
          {/* During Clinic Hours */}
          <div className="p-4 rounded-xl bg-red-50/80 border border-red-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-800 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>During Clinic Hours</span>
              </span>
              <span className="text-xs text-red-700 font-medium">Mon-Fri 8:30am-5pm | Sat 8:30am-12:30pm</span>
            </div>
            <p className="text-sm font-semibold text-gray-900">
              Call our surgery immediately so our veterinary team can prepare:
            </p>
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-all active:scale-98"
            >
              <Phone className="w-4 h-4" />
              <span>Call Clinic: (07) 5443 2099</span>
            </a>
            <div className="flex items-center gap-1.5 text-xs text-gray-600 pt-1">
              <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>184 Maroochydore Road, Maroochydore, QLD 4558</span>
            </div>
          </div>

          {/* After Hours Care */}
          <div className="p-4 rounded-xl bg-white border border-[#DCD3C1] space-y-2.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                <span>After Hours & Overnight</span>
              </span>
              <span className="text-xs text-gray-500">Sundays & Public Holidays</span>
            </div>
            <p className="text-sm text-gray-700">
              For after-hours emergencies when our surgery is closed, please contact the <strong>Animal Emergency Service Tanawha</strong>:
            </p>
            <a
              href={CLINIC_INFO.emergencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-[#2E6E7E] hover:bg-[#245864] text-white font-medium text-sm shadow-2xs transition-all"
            >
              <span>Visit Animal Emergency Service Tanawha</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Transport Tips */}
          <div className="p-3 rounded-xl bg-[#F4EFE6] border border-[#DCD3C1] text-xs text-gray-700 space-y-1">
            <p className="font-semibold text-gray-800">⚠️ Important safety reminders:</p>
            <ul className="list-disc list-inside space-y-0.5 text-gray-600">
              <li>Keep injured dogs gently restrained on a leash.</li>
              <li>Transport cats securely in an appropriate pet carrier.</li>
              <li>Please call ahead while in transit so staff can clear the triage area.</li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-[#DCD3C1] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium text-gray-700 bg-white border border-[#DCD3C1] hover:bg-[#F4EFE6] rounded-full transition-colors cursor-pointer"
          >
            I Understand / Close
          </button>
        </div>
      </div>
    </div>
  );
};

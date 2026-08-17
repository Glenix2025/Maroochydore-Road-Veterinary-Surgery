import React, { useState, useMemo } from 'react';
import { X, Search, BookOpen, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { FAQ_DATA } from '../data/faqData';

interface FaqExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFaq: (question: string) => void;
}

export const FaqExplorerModal: React.FC<FaqExplorerModalProps> = ({
  isOpen,
  onClose,
  onSelectFaq
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All FAQs (21)' },
    { id: 'services', label: 'Services & Surgery' },
    { id: 'appointments', label: 'Bookings & Records' },
    { id: 'location-hours', label: 'Hours & Location' },
    { id: 'emergency', label: 'Emergency Care' },
    { id: 'wellness', label: 'Pet Care & Pharmacy' },
    { id: 'policies', label: 'Policies & Pricing' },
  ];

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((faq) => {
      const matchesCategory =
        selectedCategory === 'all' || faq.category === selectedCategory;
      const matchesSearch =
        searchTerm === '' ||
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150">
      <div
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-[#DCD3C1] flex flex-col max-h-[90vh] overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#2E6E7E] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-white/10 text-white">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">
                Clinic FAQ Knowledge Base
              </h2>
              <p className="text-xs text-white/80">
                Official verified answers for Maroochydore Road Veterinary Surgery
              </p>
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

        {/* Search & Category Filter */}
        <div className="p-4 border-b border-[#DCD3C1] bg-[#F4EFE6]/50 flex flex-col gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search services, vaccinations, surgery, hours, pricing..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#DCD3C1] rounded-full focus:outline-none focus:ring-2 focus:ring-[#2E6E7E] focus:border-transparent transition-all placeholder:text-gray-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#2E6E7E] text-white shadow-2xs'
                    : 'bg-white text-gray-700 border border-[#DCD3C1] hover:bg-[#F4EFE6]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 divide-y divide-gray-100 custom-scrollbar space-y-2 bg-gray-50/50">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-sm font-medium">No matching FAQs found for "{searchTerm}".</p>
              <p className="text-xs mt-1 text-gray-400">
                Please contact the clinic directly at (07) 5443 2099 or ask our virtual assistant!
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="pt-2 pb-2 first:pt-0 last:pb-0"
                >
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#DCD3C1]/60 hover:border-[#2E6E7E]/40 cursor-pointer transition-all shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-[#F4EFE6] text-[#2E6E7E] border border-[#DCD3C1] text-xs font-bold flex items-center justify-center mt-0.5">
                        {faq.id}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-800">
                          {faq.question}
                        </h3>
                        {isExpanded && (
                          <div className="mt-2 text-sm text-gray-600 leading-relaxed bg-[#F8F9FA] p-3 rounded-lg border border-gray-100">
                            <p>{faq.answer}</p>
                            
                            {/* Action Buttons in FAQ */}
                            <div className="mt-3 flex items-center gap-2 flex-wrap pt-2 border-t border-gray-200/60">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectFaq(faq.question);
                                  onClose();
                                }}
                                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-[#2E6E7E] text-white hover:bg-[#245864] transition-colors cursor-pointer"
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>Ask in Chat</span>
                              </button>

                              {faq.actionLink && (
                                <a
                                  href={faq.actionLink.url}
                                  target={faq.actionLink.url.startsWith('http') ? '_blank' : undefined}
                                  rel={faq.actionLink.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-white border border-[#DCD3C1] text-gray-700 hover:bg-[#F4EFE6] transition-colors"
                                >
                                  <span>{faq.actionLink.label}</span>
                                  {faq.actionLink.url.startsWith('http') && <ExternalLink className="w-3 h-3 text-gray-400" />}
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 text-gray-400 shrink-0 mt-1 transition-transform ${
                        isExpanded ? 'rotate-90 text-[#2E6E7E]' : ''
                      }`}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-[#DCD3C1] flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filteredFaqs.length} of 21 verified FAQ items</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-gray-700 bg-white border border-[#DCD3C1] hover:bg-[#F4EFE6] rounded-full transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

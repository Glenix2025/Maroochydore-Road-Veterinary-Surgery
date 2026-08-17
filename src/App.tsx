/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { IntroBanner } from './components/IntroBanner';
import { ChatWindow } from './components/ChatWindow';
import { ClinicInfoCards } from './components/ClinicInfoCards';
import { Footer } from './components/Footer';
import { FaqExplorerModal } from './components/FaqExplorerModal';
import { EmergencyModal } from './components/EmergencyModal';

export default function App() {
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [activeQuery, setActiveQuery] = useState<string | null>(null);

  const handleSelectFaqFromExplorer = (question: string) => {
    setActiveQuery(question);
    setIsFaqOpen(false);
  };

  const handleAskQuestion = (question: string) => {
    setActiveQuery(question);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFE6] text-[#333333] font-sans selection:bg-[#2E6E7E]/20 selection:text-[#2E6E7E]">
      {/* 1. Header (Logo + Clinic Name + Tagline + Booking CTA + Pet Portal) */}
      <Header
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenFaqExplorer={() => setIsFaqOpen(true)}
      />

      {/* Main Single Page Content */}
      <main className="flex-1 flex flex-col items-center justify-start pb-8 px-3 sm:px-6">
        {/* 2. Short Intro Line */}
        <IntroBanner />

        {/* 3. Chatbot Window (Main focus of the page - Sleek Interface) */}
        <ChatWindow
          onOpenFaqExplorer={() => setIsFaqOpen(true)}
          onOpenEmergency={() => setIsEmergencyOpen(true)}
          externalQuery={activeQuery}
          onClearExternalQuery={() => setActiveQuery(null)}
        />

        {/* Quick Clinic Info Cards */}
        <ClinicInfoCards
          onAskQuestion={handleAskQuestion}
          onOpenEmergency={() => setIsEmergencyOpen(true)}
        />
      </main>

      {/* 4. Footer (Address, Phone, Hours, Emergency, Booking Link) */}
      <Footer
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenFaqExplorer={() => setIsFaqOpen(true)}
      />

      {/* Modal: All 21 Verified FAQs Explorer */}
      <FaqExplorerModal
        isOpen={isFaqOpen}
        onClose={() => setIsFaqOpen(false)}
        onSelectFaq={handleSelectFaqFromExplorer}
      />

      {/* Modal: Immediate Emergency Response */}
      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />
    </div>
  );
}

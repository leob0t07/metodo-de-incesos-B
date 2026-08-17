import React from 'react';
import { TopBanner } from './components/TopBanner';
import { Hero } from './components/Hero';
import { AudienceCards } from './components/AudienceCards';
import { SensoryExperience } from './components/SensoryExperience';
import { WhatYouLearn } from './components/WhatYouLearn';
import { FormulasShowcase } from './components/FormulasShowcase';
import { MaterialMockups } from './components/MaterialMockups';
import { DeliverablesGrid } from './components/DeliverablesGrid';
import { HobbyFocus } from './components/HobbyFocus';
import { IncomeOpportunity } from './components/IncomeOpportunity';
import { BonusSection } from './components/BonusSection';
import { SocialProof } from './components/SocialProof';
import { MentorSection } from './components/MentorSection';
import { PricingTable } from './components/PricingTable';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqAccordion } from './components/FaqAccordion';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { StickyMobileCta } from './components/StickyMobileCta';
import { ScratchBonusModal } from './components/ScratchBonusModal';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#292722] flex flex-col font-sans">
      {/* 1. Top Bar */}
      <TopBanner />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />

        {/* 4. Audience Identification (Você pode começar por qualquer motivo) */}
        <AudienceCards />

        {/* 5. Sensory Experience */}
        <SensoryExperience />

        {/* 6. What You Will Learn (O que você vai aprender) */}
        <WhatYouLearn />

        {/* 7. +200 Formulas Showcase */}
        <FormulasShowcase />

        {/* 8. Material Mockups (Olha o que você recebe) */}
        <MaterialMockups />

        {/* 9. Deliverables Grid (8 cards) */}
        <DeliverablesGrid />

        {/* 10. Hobby Focus (Comece como hobby) */}
        <HobbyFocus />

        {/* 11. Income Opportunity (E se virar renda?) */}
        <IncomeOpportunity />

        {/* 12. Bonus Section */}
        <BonusSection />

        {/* 13. Social Proof */}
        <SocialProof />

        {/* 14. Mentor Section */}
        <MentorSection />

        {/* 15. Pricing Comparison */}
        <PricingTable />

        {/* 16. Guarantee Section */}
        <GuaranteeSection />

        {/* 18. FAQ Accordion */}
        <FaqAccordion />

        {/* 19. Final CTA */}
        <FinalCta />
      </main>

      {/* Footer */}
      <Footer />

      {/* 8. Mobile Sticky CTA Bar */}
      <StickyMobileCta />

      {/* 20. Scratchcard Surprise Modal (triggers after 5 seconds) */}
      <ScratchBonusModal />
    </div>
  );
}

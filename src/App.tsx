import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { Mechanism } from './components/Mechanism';
import { AudienceTarget } from './components/AudienceTarget';
import { ThreeSteps } from './components/ThreeSteps';
import { Testimonials } from './components/Testimonials';
import { DeliverablesList } from './components/DeliverablesList';
import { AuthorSection } from './components/AuthorSection';
import { PricingSection } from './components/PricingSection';
import { DownsellModal } from './components/DownsellModal';
import { CheckoutModal } from './components/CheckoutModal';
import { GuidePreviewModal } from './components/GuidePreviewModal';
import { GuaranteeSupport } from './components/GuaranteeSupport';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PlanType } from './types';
import { CHECKOUT_URLS } from './data/content';

export default function App() {
  const [isDownsellOpen, setIsDownsellOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isGuidePreviewOpen, setIsGuidePreviewOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<{
    id: PlanType;
    name: string;
    price: string;
    originalPrice?: string;
    badge?: string;
  } | null>(null);

  // Smooth scroll helper to pricing section
  const scrollToPricing = () => {
    const pricingEl = document.getElementById('precos');
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handlers for pricing choices
  const handleSelectCompleto = () => {
    window.open(CHECKOUT_URLS.completo, '_blank', 'noopener,noreferrer');
  };

  const handleSelectEssencial = () => {
    // Intercept: trigger downsell modal first
    setIsDownsellOpen(true);
  };

  // Handlers for downsell decision
  const handleAcceptDownsellUpgrade = () => {
    setIsDownsellOpen(false);
    window.open(CHECKOUT_URLS.downsell, '_blank', 'noopener,noreferrer');
  };

  const handleDeclineDownsellUpgrade = () => {
    setIsDownsellOpen(false);
    window.open(CHECKOUT_URLS.essencial, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#07100B] text-[#EDE7DE] font-sans antialiased flex flex-col">
      {/* 1. Barra superior */}
      <TopBar />

      {/* 2. Hero */}
      <Hero
        onCtaClick={scrollToPricing}
        onOpenPreview={() => setIsGuidePreviewOpen(true)}
      />

      {/* 3. Mecanismo (bloco escuro de destaque) */}
      <Mechanism />

      {/* 5. Segmentação — "Para quem é este método" */}
      <AudienceTarget />

      {/* 6. [NOVO] Em 3 passos simples */}
      <ThreeSteps onCtaClick={scrollToPricing} />

      {/* 7. Depoimentos (Fundo claro intercalado #FAF7F0) */}
      <Testimonials />

      {/* 8. Lista única do que você recebe */}
      <DeliverablesList />

      {/* 9. Autora */}
      <AuthorSection />

      {/* 10. Preço (Dois planos lado a lado) */}
      <PricingSection
        onSelectCompleto={handleSelectCompleto}
        onSelectEssencial={handleSelectEssencial}
      />

      {/* 12. Garantia + Suporte */}
      <GuaranteeSupport />

      {/* 13. FAQ (Fundo claro intercalado #FAF7F0) */}
      <FaqSection />

      {/* 14. Rodapé */}
      <Footer />

      {/* Pop-up do Livro Interativo: Exemplo do Guia */}
      <GuidePreviewModal
        isOpen={isGuidePreviewOpen}
        onClose={() => setIsGuidePreviewOpen(false)}
        onUnlockAll={scrollToPricing}
      />

      {/* 11. [NOVO] Pop-up de Downsell (dispara ao clicar em "Quero o Essencial") */}
      <DownsellModal
        isOpen={isDownsellOpen}
        onClose={() => setIsDownsellOpen(false)}
        onAcceptUpgrade={handleAcceptDownsellUpgrade}
        onDeclineUpgrade={handleDeclineDownsellUpgrade}
      />

      {/* Checkout Modal Interativo para Concluir Inscrição */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedPlan={selectedPlanForCheckout}
      />
    </div>
  );
}

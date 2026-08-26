/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HeaderBanner } from './components/HeaderBanner';
import { HeroSection } from './components/HeroSection';
import { IntentionSection } from './components/IntentionSection';
import { ProblemSection } from './components/ProblemSection';
import { MethodSection } from './components/MethodSection';
import { ResultsSection } from './components/ResultsSection';
import { FormulasSection } from './components/FormulasSection';
import { LabSheetSection } from './components/LabSheetSection';
import { ProductionChecklistSection } from './components/ProductionChecklistSection';
import { BusinessSection } from './components/BusinessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AuthorSection } from './components/AuthorSection';
import { PricingSection } from './components/PricingSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<'essencial' | 'completo'>('completo');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero-section');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setShowStickyBar(rect.bottom < 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenCheckout = (plan: 'essencial' | 'completo' = 'completo') => {
    const url =
      plan === 'essencial'
        ? 'https://pay.cakto.com.br/tcigszt_1046784'
        : 'https://pay.cakto.com.br/34rnsrh_1046784';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleScrollToOffer = () => {
    const offerEl = document.getElementById('oferta-section');
    if (offerEl) {
      offerEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleOpenCheckout('completo');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA] text-[#123824] font-sans selection:bg-[#D4AF37]/30 selection:text-[#0D2E1E]">
      
      {/* Top Alert & Guarantee Ribbon */}
      <HeaderBanner />

      <main className="flex-grow pb-20 md:pb-0">
        {/* 1. HERO (Cabeçalho de Alto Impacto) */}
        <HeroSection onCtaClick={handleScrollToOffer} />

        {/* 2. INTENÇÃO (Micro-Segmentação Visual - 3 Cards Clicáveis) */}
        <IntentionSection />

        {/* 3. O PROBLEMA (Quebra de Padrão e Empatia) */}
        <ProblemSection />

        {/* 4. O MÉTODO (4 Passos Visuais) */}
        <MethodSection />

        {/* 5. O RESULTADO (Galeria Visual de Transformação) */}
        <ResultsSection />

        {/* 6. +200 FÓRMULAS (Acervo Aromático em Cards Categorizados) */}
        <FormulasSection />

        {/* 7. LABORATÓRIO (A Ficha de Controle de Ponto) */}
        <LabSheetSection />

        {/* 8. PRIMEIRA PRODUÇÃO (Checklist Guiado) */}
        <ProductionChecklistSection />

        {/* 9. POSSIBILIDADE DE VENDA (Transição Suave para Negócio) */}
        <BusinessSection />

        {/* 10. PROVA SOCIAL (3 Depoimentos no Estilo Avaliação/WhatsApp) */}
        <TestimonialsSection />

        {/* 11. QUEM ESTÁ POR TRÁS (Autoridade Rápida) */}
        <AuthorSection />

        {/* 12. OFERTA DUPLA (Tabela Comparativa / Decoy Pricing) */}
        <PricingSection onSelectPlan={(plan) => handleOpenCheckout(plan)} />

        {/* 13. GARANTIA (Risco Zero) */}
        <GuaranteeSection />

        {/* 14. FAQ (Perguntas Frequentes Accordion) */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer onCtaClick={() => handleOpenCheckout('completo')} />

      {/* Mobile-First Sticky Conversion Bar */}
      <StickyMobileBar
        visible={showStickyBar}
        onCtaClick={() => handleOpenCheckout('completo')}
      />

      {/* Interactive Checkout Modal Simulator */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        plan={selectedPlan}
        onSwitchPlan={(plan) => setSelectedPlan(plan)}
      />

    </div>
  );
}

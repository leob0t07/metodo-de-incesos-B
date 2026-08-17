import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CHECKOUT_URL } from '../data/landingData';

export const StickyMobileCta: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past 400px (past hero)
      if (window.scrollY > 450) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      id="sticky-mobile-cta"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#6D675D]/20 px-4 py-3 shadow-2xl transition-all duration-300 animate-slide-up"
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="text-left">
          <span className="text-[10px] uppercase tracking-wider text-[#6D675D] font-bold block">
            Acesso Completo
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-[#6D675D] line-through">R$ 97</span>
            <span className="text-lg font-bold text-[#374438] font-editorial leading-tight">R$ 19,99</span>
          </div>
        </div>

        <a
          id="sticky-mobile-button"
          href="#pricing-section"
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#53634D] hover:bg-[#374438] active:scale-95 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md transition-all text-center tracking-wide"
        >
          <span>QUERO COMEÇAR</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

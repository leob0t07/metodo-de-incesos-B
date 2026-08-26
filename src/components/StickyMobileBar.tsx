import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface StickyMobileBarProps {
  onCtaClick: () => void;
  visible: boolean;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onCtaClick, visible }) => {
  if (!visible) return null;

  return (
    <aside aria-label="Acesso rápido à oferta" className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#0D2E1E]/15 p-3 sm:p-4 shadow-2xl transition-transform duration-300 md:hidden">
      <div className="max-w-md mx-auto">
        <a
          id="sticky-mobile-cta"
          href="https://pay.cakto.com.br/34rnsrh_1046784"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-sm rounded-full shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform uppercase tracking-wider cursor-pointer font-sans text-center block"
        >
          <span>QUERO APRENDER</span>
          <span>➔</span>
        </a>
      </div>
    </aside>
  );
};



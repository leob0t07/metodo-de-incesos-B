import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck, Flame } from 'lucide-react';
import { CHECKOUT_URL } from '../data/landingData';

export const FinalCta: React.FC = () => {
  return (
    <section id="final-cta-section" className="py-16 md:py-24 bg-[#374438] text-white relative overflow-hidden">
      {/* Subtle organic gradient backdrop */}
      <div className="absolute inset-0 bg-radial from-[#53634D]/40 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center space-y-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B18A54] bg-[#292722]/60 px-4 py-1.5 rounded-full border border-[#B18A54]/30">
          <Sparkles className="w-3.5 h-3.5 text-[#B18A54]" />
          <span>SUA JORNADA ARTESANAL COMEÇA AQUI</span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Seu primeiro incenso <span className="italic font-normal text-[#EFE7D8] underline decoration-[#B18A54]/60">pode começar hoje</span>.
        </h2>

        <p className="text-base sm:text-xl text-[#EFE7D8]/85 max-w-2xl mx-auto leading-relaxed">
          Aprenda. Crie. Experimente. E descubra até onde essa nova habilidade pode levar você.
        </p>

        {/* Pricing Badge Box */}
        <div className="inline-flex flex-col items-center bg-[#292722]/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/15">
          <span className="text-xs uppercase tracking-wider text-[#EFE7D8]/70">Oferta Especial de Lançamento</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-sm text-[#EFE7D8]/50 line-through">R$ 97,00</span>
            <span className="text-4xl sm:text-5xl font-bold text-white font-editorial">R$ 19,99</span>
            <span className="text-xs bg-[#53634D] text-[#EFE7D8] px-2 py-0.5 rounded-md font-semibold">pagamento único</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-2">
          <a
            id="final-cta-button"
            href="#pricing-section"
            className="group inline-flex items-center justify-center gap-3 bg-[#EFE7D8] hover:bg-white text-[#374438] text-base sm:text-xl font-bold py-4.5 px-9 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-100"
          >
            <span>QUERO COMEÇAR AGORA</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4 text-xs font-medium text-[#EFE7D8]/80 mt-4">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#B18A54]" />
              Acesso imediato
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#B18A54]" />
              Acesso vitalício
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#B18A54]" />
              7 dias de garantia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

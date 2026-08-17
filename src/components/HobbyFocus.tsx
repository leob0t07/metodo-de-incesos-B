import React from 'react';
import { ArrowRight, Heart, Sparkles, Coffee, Gift, Compass } from 'lucide-react';
import { CHECKOUT_URL } from '../data/landingData';

export const HobbyFocus: React.FC = () => {
  const highlights = [
    { text: 'Faça para você.', icon: <Heart className="w-4 h-4 text-[#53634D]" /> },
    { text: 'Experimente.', icon: <Sparkles className="w-4 h-4 text-[#B18A54]" /> },
    { text: 'Presenteie.', icon: <Gift className="w-4 h-4 text-[#A65F43]" /> },
    { text: 'Descubra novos aromas.', icon: <Compass className="w-4 h-4 text-[#53634D]" /> },
    { text: 'E só depois decida se quer vender.', icon: <Coffee className="w-4 h-4 text-[#76533E]" /> },
  ];

  return (
    <section id="hobby-focus-section" className="py-16 md:py-24 bg-[#E9EFE8] text-[#292722] border-y border-[#53634D]/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#53634D] bg-white/80 px-3.5 py-1.5 rounded-full border border-[#53634D]/20 shadow-xs">
          <Heart className="w-3.5 h-3.5 text-[#53634D]" />
          <span>LIBERDADE TOTAL PARA SEU MOMENTO</span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] leading-tight max-w-3xl mx-auto">
          Você <span className="italic font-normal text-[#53634D] underline decoration-[#B18A54]/50">não precisa começar</span> pensando em vender.
        </h2>

        <p className="text-base sm:text-xl text-[#6D675D] max-w-2xl mx-auto font-normal leading-relaxed">
          Pode começar simplesmente porque gosta de aromas, plantas, artesanato ou porque quer aprender algo novo e acolhedor para a sua rotina.
        </p>

        {/* 5 Highlights Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/90 backdrop-blur-xs px-4 py-2.5 rounded-xl border border-[#53634D]/20 text-sm font-semibold text-[#292722] shadow-xs flex items-center gap-2"
            >
              {item.icon}
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="pt-6">
          <a
            id="hobby-cta-button"
            href="#pricing-section"
            className="group inline-flex items-center justify-center gap-3 bg-[#53634D] hover:bg-[#374438] text-white text-base sm:text-lg font-bold py-4 px-8 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>QUERO EXPERIMENTAR</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="text-xs text-[#6D675D] mt-3 font-medium">
            Acesso vitalício • Apenas R$ 19,99 • 7 dias de garantia
          </p>
        </div>
      </div>
    </section>
  );
};

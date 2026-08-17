import React from 'react';
import { BONUS_LIST } from '../data/landingData';
import { Gift, Sparkles, Check } from 'lucide-react';

export const BonusSection: React.FC = () => {
  return (
    <section id="bonus-section" className="py-16 md:py-24 bg-[#FBF8F3] border-y border-[#6D675D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A65F43] bg-[#A65F43]/10 px-3 py-1 rounded-full">
            <Gift className="w-3.5 h-3.5 text-[#A65F43]" />
            <span>PRESENTES ESPECIAIS INCLUSOS</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
            E ainda tem mais.
          </h2>
          <p className="text-base sm:text-lg text-[#6D675D]">
            Materiais complementares que você recebe sem pagar nada a mais hoje.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {BONUS_LIST.map((bonus) => (
            <div
              key={bonus.id}
              id={`bonus-card-${bonus.id}`}
              className="bg-white rounded-3xl overflow-hidden border border-[#6D675D]/15 hover:border-[#53634D]/50 transition-all duration-300 shadow-xs hover:shadow-lg flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE7D8]">
                <img
                  src={bonus.image}
                  alt={bonus.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/60 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-[#A65F43] text-white text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wider">
                  {bonus.number}
                </div>
                <div className="absolute top-3 right-3 bg-white/95 text-[#53634D] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                  {bonus.badge}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3 text-left">
                <div>
                  <span className="text-xs font-semibold text-[#A65F43] uppercase tracking-wider block mb-1">
                    {bonus.subtitle}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-[#292722]">
                    {bonus.title}
                  </h3>
                  <p className="text-sm text-[#6D675D] mt-2 leading-relaxed">
                    {bonus.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#6D675D]/10 flex items-center justify-between text-xs font-semibold text-[#53634D]">
                  <span>Valor separado: R$ 29,90</span>
                  <span className="text-[#A65F43] font-bold">GRÁTIS HOJE</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

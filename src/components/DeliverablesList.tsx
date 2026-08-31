import React from 'react';
import { PackageCheck, Check } from 'lucide-react';
import { DELIVERABLES } from '../data/content';

export const DeliverablesList: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0D1F14] border-b border-[#D4A62E]/20 relative overflow-hidden text-[#FAF8F3]">
      
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-[radial-gradient(circle,rgba(212,166,46,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-18">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-black/40 shadow-sm">
            <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Conteúdo Completo do Acervo
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight">
            Veja tudo que está incluso no{' '}
            <span className="text-[#D4A62E]">Método Incensos Milenares</span>
          </h2>
        </div>

        {/* 6 Deliverables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DELIVERABLES.map((item, index) => (
            <div
              key={index}
              className="relative p-6 sm:p-7 rounded-xl bg-white/5 border border-[#D4A62E]/25 hover:border-[#D4A62E]/60 transition-all duration-300 flex flex-col justify-between shadow-xl backdrop-blur-sm group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  {/* Editorial Serif Number */}
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-[#D4A62E] tracking-wider">
                    {item.number}
                  </span>
                  
                  <span className="px-2.5 py-1 rounded-md bg-black/40 border border-[#D4A62E]/30 text-[10px] font-bold uppercase tracking-wider text-[#D4A62E]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold uppercase text-white mb-2 leading-snug tracking-wide">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-[#D4A62E] uppercase tracking-wider">
                <Check className="w-4 h-4 text-[#D4A62E]" />
                <span>Acesso 100% Incluso</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


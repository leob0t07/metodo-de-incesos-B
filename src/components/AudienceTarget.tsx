import React from 'react';
import { AUDIENCE_POINTS } from '../data/content';
import { CheckCircle2 } from 'lucide-react';

export const AudienceTarget: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0D1F14] border-b border-[#D4A62E]/20 relative text-[#FAF8F3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-black/40 shadow-sm">
            <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Identificação Botânica
            </span>
          </div>
          
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight">
            Para quem é o{' '}
            <span className="text-[#D4A62E]">Método Incensos Milenares?</span>
          </h2>
        </div>

        {/* Audience Items Grid with Roman Numerals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AUDIENCE_POINTS.map((point, index) => (
            <div
              key={index}
              className="relative p-6 sm:p-7 rounded-xl bg-white/5 border border-[#D4A62E]/25 hover:border-[#D4A62E]/60 transition-all duration-300 flex flex-col justify-between shadow-xl backdrop-blur-sm group"
            >
              {/* Roman Numeral as an artistic typographic badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#D4A62E] tracking-wider">
                  {point.roman}.
                </span>
                <span className="w-8 h-8 rounded-full bg-black/40 border border-[#D4A62E]/30 flex items-center justify-center text-[#D4A62E] group-hover:bg-[#D4A62E] group-hover:text-[#0D1F14] transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
              </div>

              <p className="text-sm sm:text-base text-white/80 font-normal leading-relaxed">
                {point.text}
              </p>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold">
                <span>✓ Método Adaptado</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


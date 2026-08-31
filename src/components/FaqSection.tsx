import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAF8F3] text-[#0D1F14] border-b border-[#D4A62E]/30 relative overflow-hidden">
      
      {/* Subtle background flair */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[radial-gradient(circle,rgba(212,166,46,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-[#0D1F14] text-[#D4A62E] shadow-sm">
            <span className="text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Dúvidas Frequentes
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#0D1F14] leading-tight mb-4">
            Perguntas <span className="text-[#B88D22]">Frequentes</span>
          </h2>
          <p className="text-sm sm:text-base text-[#0D1F14]/75">
            Tudo o que você precisa saber antes de iniciar sua jornada na alquimia dos incensos naturais.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-2 border-[#D4A62E] shadow-xl'
                    : 'bg-white/80 border-[#D4A62E]/30 hover:border-[#D4A62E]/60'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-[#0D1F14] leading-snug uppercase tracking-wide">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#D4A62E] text-[#0D1F14] rotate-180'
                        : 'bg-[#0D1F14]/10 text-[#0D1F14]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 border-t border-[#D4A62E]/20 mt-1 text-xs sm:text-sm text-[#0D1F14]/80 leading-relaxed">
                    <p className="pt-3">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};


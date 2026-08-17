import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/landingData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
          <HelpCircle className="w-3.5 h-3.5 text-[#53634D]" />
          <span>DÚVIDAS FREQUENTES</span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          Perguntas frequentes respondidas.
        </h2>
        <p className="text-base text-[#6D675D]">
          Tudo o que você precisa saber antes de iniciar sua jornada com incensos artesanais.
        </p>
      </div>

      {/* Accordion list */}
      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.id}
              id={`faq-item-${item.id}`}
              className="bg-white rounded-2xl border border-[#6D675D]/15 overflow-hidden transition-all duration-200 shadow-2xs"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F7F3EC]/50 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="font-editorial text-lg sm:text-xl font-bold text-[#292722]">
                  {item.question}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-[#53634D] text-white' : 'bg-[#EFE7D8] text-[#292722]'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#6D675D] leading-relaxed border-t border-[#6D675D]/10">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

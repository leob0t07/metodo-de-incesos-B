import React, { useState } from 'react';
import { FAQ_DATA } from '../data/landingData';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-16 md:py-24 bg-[#FAFCFA] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed">
            Tudo o que você precisa saber antes de iniciar sua jornada na alquimia dos incensos naturais:
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3.5">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white rounded-[22px] border border-[#0D2E1E]/10 overflow-hidden transition-all duration-200 shadow-xs hover:border-[#D4AF37]/50"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif italic text-base sm:text-lg font-bold text-[#0D2E1E]">
                    {item.question}
                  </span>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#EBF5EE] text-[#059669] border border-[#059669]/30' : 'bg-[#FAFCFA] text-[#476B55] border border-[#0D2E1E]/15'
                  }`}>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-[#476B55] leading-relaxed border-t border-[#0D2E1E]/10 pt-3.5 font-normal bg-[#FAFCFA]">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions note */}
        <div className="mt-10 p-5 sm:p-6 rounded-[22px] bg-white border border-[#0D2E1E]/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-[14px] bg-[#EBF5EE] text-[#059669] border border-[#059669]/20">
              <MessageCircle className="w-5 h-5" />
            </span>
            <div className="text-left">
              <p className="text-xs font-bold text-[#0D2E1E]">Ainda ficou com alguma dúvida?</p>
              <p className="text-[11px] text-[#476B55]">Nosso suporte responde prontamente pelo e-mail oficial.</p>
            </div>
          </div>
          <a
            href="#oferta-section"
            className="text-xs font-bold text-[#B8860B] hover:text-[#996515] shrink-0 underline uppercase tracking-wider"
          >
            Ir para os Pacotes ➔
          </a>
        </div>

      </div>
    </section>
  );
};



import React from 'react';
import { ArrowRight, Scale, HandMetal, Flame } from 'lucide-react';
import { THREE_STEPS } from '../data/content';

interface ThreeStepsProps {
  onCtaClick: () => void;
}

export const ThreeSteps: React.FC<ThreeStepsProps> = ({ onCtaClick }) => {
  const stepIcons = [
    <Scale className="w-5 h-5 text-[#D4A62E]" />,
    <HandMetal className="w-5 h-5 text-[#D4A62E]" />,
    <Flame className="w-5 h-5 text-[#D4A62E]" />
  ];

  return (
    <section className="py-16 md:py-24 bg-[#0D1F14] border-b border-[#D4A62E]/20 relative overflow-hidden text-[#FAF8F3]">
      
      {/* Visual flourishes */}
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(212,166,46,0.1),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-18">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-black/40 shadow-sm">
            <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Processo Prático em 3 Etapas
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight">
            Em <span className="text-[#D4A62E]">3 passos simples</span>, você sai do zero e produz seu primeiro incenso perfumado e com queima limpa.
          </h2>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {THREE_STEPS.map((item, index) => (
            <div
              key={index}
              className="relative p-6 sm:p-7 rounded-xl bg-white/5 border border-[#D4A62E]/30 hover:border-[#D4A62E] transition-all duration-300 flex flex-col justify-between shadow-2xl backdrop-blur-sm group hover:-translate-y-1"
            >
              <div>
                {/* Header of the Step */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-black/40 border border-[#D4A62E]/40 flex items-center justify-center">
                    {stepIcons[index]}
                  </div>
                  <span className="font-serif text-4xl sm:text-5xl font-bold text-[#D4A62E] transition-colors">
                    {item.step}
                  </span>
                </div>

                <div className="inline-block text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold mb-2">
                  {item.tag}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold uppercase text-white mb-3 tracking-wide">
                  {item.name}
                </h3>

                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#D4A62E] font-bold uppercase tracking-wider">
                <span>Etapa {index + 1} de 3</span>
                <span>✓ Comprovado</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={onCtaClick}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black text-xs sm:text-sm rounded-lg uppercase tracking-widest transition-all duration-200 shadow-xl cursor-pointer group"
          >
            <span>Quero Aprender os 3 Passos</span>
            <ArrowRight className="w-4 h-4 text-[#0D1F14] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};


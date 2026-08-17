import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/landingData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const ProcessSteps: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process-steps-section" className="py-16 md:py-24 bg-[#EFE7D8]/60 border-y border-[#6D675D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
            <span>PROCESSO VISUAL PASSO A PASSO</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
            Do ingrediente ao seu primeiro incenso.
          </h2>
          <p className="text-base sm:text-lg text-[#6D675D] font-normal">
            Você acompanha visualmente cada etapa — sem precisar descobrir tudo sozinho.
          </p>
        </div>

        {/* 6 Steps Grid in Bento Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {PROCESS_STEPS.map((step, idx) => {
            const isHovered = activeStep === idx;
            return (
              <div
                key={step.id}
                id={`step-card-${step.id}`}
                onMouseEnter={() => setActiveStep(idx)}
                className={`group relative bg-white rounded-2xl overflow-hidden border transition-all duration-200 shadow-2xs flex flex-col justify-between ${
                  isHovered ? 'border-[#53634D] shadow-sm -translate-y-0.5' : 'border-[#EFE7D8] hover:border-[#DED4C1]'
                }`}
              >
                {/* Image Header with Step Number */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE7D8]">
                  <img
                    src={step.image}
                    alt={`${step.title} - ${step.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/60 via-transparent to-transparent" />
                  
                  {/* Number Badge */}
                  <div className="absolute top-3 left-3 bg-[#292722]/85 backdrop-blur-xs text-[#EFE7D8] text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border border-white/20">
                    ETAPA {step.number}
                  </div>

                  {/* Tag Badge */}
                  <div className="absolute top-3 right-3 bg-[#A65F43] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                    {step.tag}
                  </div>

                  {/* Subtitle on image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-xs font-light tracking-wide text-[#EFE7D8]/90 block">
                      {step.subtitle}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#292722] flex items-center justify-between">
                      <span>{step.title}</span>
                      <CheckCircle2 className={`w-4 h-4 transition-colors ${isHovered ? 'text-[#53634D]' : 'text-[#6D675D]/40'}`} />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6D675D] leading-relaxed mt-1.5">
                      {step.description}
                    </p>
                  </div>

                  {/* Micro indicator */}
                  <div className="pt-2 border-t border-[#EFE7D8] flex items-center justify-between text-xs text-[#53634D] font-medium">
                    <span>Fácil execução em casa</span>
                    <span className="text-[#DED4C1] group-hover:text-[#53634D] transition-colors">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Guarantee Banner */}
        <div className="mt-8 max-w-2xl mx-auto bg-white border border-[#DED4C1] rounded-2xl p-4 sm:p-5 text-center shadow-2xs flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#53634D] text-white flex items-center justify-center shrink-0 text-sm font-bold">
            ✓
          </div>
          <p className="text-xs sm:text-sm text-[#292722] font-medium">
            <strong>Sem segredos ou receitas misteriosas:</strong> Proporções explicadas em gramas e colheres caseiras.
          </p>
        </div>
      </div>
    </section>
  );
};

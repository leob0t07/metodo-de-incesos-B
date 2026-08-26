import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Flame, Leaf, Sparkles, Wand2, ShieldCheck, ArrowRight } from 'lucide-react';
import mapaExecucaoImg from '../assets/images/mapa_execucao_1787680088695.jpg';

export const ProductionChecklistSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(3);

  const chronologicalSteps = [
    {
      num: '1',
      title: 'Escolha das Ervas',
      detail: 'Use o que já tem em casa',
      desc: 'Seleção das ervas culinárias secas (alecrim, alfazema, hortelã) ou resinas que você já possui sem precisar comprar nada extra.',
      badge: 'Passo 1 • 5 min'
    },
    {
      num: '2',
      title: 'Pesagem 3:2:1',
      detail: 'Regra simples sem balança de precisão',
      desc: 'Use uma simples colher medidora para aplicar a proporção áurea de queima: base aromática, resina e aglutinante botânico.',
      badge: 'Passo 2 • 5 min'
    },
    {
      num: '3',
      title: 'Modelagem Rápida',
      detail: '15 minutos para enrolar',
      desc: 'Hidratação com gotas d\'água até atingir o ponto de argila e modelagem rápida nas varetas ou em formato cone com as pontas dos dedos.',
      badge: 'Passo 3 • 15 min'
    },
    {
      num: '4',
      title: 'Secagem & Queima Limpa',
      detail: 'Após a secagem, faça sua primeira queima',
      desc: 'Deixe o primeiro lote descansar em local arejado durante o processo de secagem. Após a secagem adequada, faça sua primeira queima.',
      badge: 'Passo 4 • Secagem & Queima'
    }
  ];

  return (
    <section id="producao-section" className="py-16 md:py-24 bg-[#FAFCFA] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Mapa de Execução Rápida: Prepare Seu 1º Lote em 24 Horas
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed font-normal">
            Do zero à primeira queima ainda esta semana, seguindo o passo a passo de preparação e secagem.
          </p>
        </div>

        {/* Deliverable 3 Main Box */}
        <div className="bg-white rounded-[28px] p-6 sm:p-8 md:p-10 border border-[#0D2E1E]/10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left/Top: Large Visual Workbench Photo Card with aluminium tray */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[22px] overflow-hidden border border-[#D4AF37]/30 shadow-md group bg-[#F4F8F5]">
                <img
                  src={mapaExecucaoImg}
                  alt="Mapa de execução no celular ao lado de assadeira com incensos secando na bancada"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-square object-cover object-center group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E1E]/70 via-transparent to-transparent opacity-60 pointer-events-none" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-[16px] border border-[#D4AF37]/40 flex items-center justify-between text-xs text-[#0D2E1E] shadow-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#B8860B]" />
                    <span className="font-bold text-[#0D2E1E] text-[11px] sm:text-xs">Cronograma Passo a Passo de 24h</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#B8860B] bg-[#FFF9E6] px-2 py-0.5 rounded-full border border-[#D4AF37]/40">
                    1º Lote em 24h
                  </span>
                </div>
              </div>
            </div>

            {/* Right/Bottom: Direct Explanation & 4 Chronological Timeline Steps */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Entregável #3 • O Mapa de Execução Rápida</span>
                </div>
                <h3 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-2 leading-snug">
                  Mapa de Execução Rápida: Prepare Seu 1º Lote em 24 Horas
                </h3>
                <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed font-normal">
                  Do zero à primeira queima ainda esta semana, seguindo o passo a passo de preparação e secagem. Um método direto e linear para você acender seu primeiro incenso artesanal com segurança absoluta:
                </p>
              </div>

              {/* 4 Chronological Steps (Visual Timeline) */}
              <div className="space-y-3 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-[#D4AF37]/25">
                {chronologicalSteps.map((step, index) => {
                  const isCurrent = activeStep === index;
                  return (
                    <div
                      key={index}
                      onClick={() => setActiveStep(index)}
                      className={`relative pl-10 p-3.5 rounded-[18px] border transition-all duration-200 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#EBF5EE] border-[#059669]/40 shadow-xs'
                          : 'bg-[#FAFCFA] border-[#0D2E1E]/10 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {/* Step Number Dot */}
                      <div className={`absolute left-2.5 top-4.5 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-xs z-10 transition-colors ${
                        isCurrent
                          ? 'bg-[#059669] text-white'
                          : 'bg-white text-[#B8860B] border border-[#D4AF37]/40'
                      }`}>
                        {step.num}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <h4 className="text-xs sm:text-sm font-bold text-[#0D2E1E] leading-tight">
                          {step.title} <span className="text-[#B8860B] font-normal text-xs">({step.detail})</span>
                        </h4>
                        <span className="text-[9px] font-bold text-[#059669] bg-[#EBF5EE] px-2 py-0.5 rounded-full border border-[#059669]/20 self-start sm:self-auto">
                          {step.badge}
                        </span>
                      </div>

                      <p className="text-[11px] sm:text-xs text-[#476B55] leading-relaxed font-normal">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Quick Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="#oferta-section"
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs rounded-full shadow-md transition-all text-center uppercase tracking-wider cursor-pointer"
                >
                  Quero Fazer Meu 1º Lote em 24h ➔
                </a>
                <span className="text-[11px] text-[#476B55] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  Acesso Instantâneo aos 3 Manuais
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

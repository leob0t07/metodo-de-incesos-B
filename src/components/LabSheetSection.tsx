import React from 'react';
import { AlertCircle, CheckCircle2, FileSpreadsheet, ShieldAlert, Sparkles, Wrench, Flame, Zap } from 'lucide-react';
import guiaPontoImg from '../assets/images/guia_ponto_1787680074626.jpg';

export const LabSheetSection: React.FC = () => {
  const errorSolutions = [
    {
      problem: 'Massa esfarelando ou grudenta?',
      solution: 'Veja a proporção exata de água e aglutinante para corrigir a textura em 10 segundos.',
      tag: 'Textura & Liga'
    },
    {
      problem: 'Incenso apagando no meio?',
      solution: 'O ajuste rápido de base combustível e liga natural que garante queima 100% contínua.',
      tag: 'Combustão Contínua'
    },
    {
      problem: 'Aroma fraco ou cheiro de queimado?',
      solution: 'Como balancear as resinas nobres e potencializar a fixação sem usar nenhuma essência sintética.',
      tag: 'Fixação Natural'
    }
  ];

  return (
    <section id="laboratorio-section" className="py-16 md:py-24 bg-[#FFFFFF] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Guia de Ponto & Solução de Erros
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed font-normal">
            O seu manual de socorro para nunca perder uma fornada.
          </p>
        </div>

        {/* Deliverable 2 Main Box */}
        <div className="bg-white rounded-[28px] p-6 sm:p-8 md:p-10 border border-[#0D2E1E]/10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left/Top: Large Visual Workbench Photo Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[22px] overflow-hidden border border-[#D4AF37]/30 shadow-md group bg-[#F4F8F5]">
                <img
                  src={guiaPontoImg}
                  alt="Guia de Ponto e Correção de Erros impresso aberto na bancada artesanal"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-square object-cover object-center group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E1E]/70 via-transparent to-transparent opacity-60 pointer-events-none" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-[16px] border border-[#D4AF37]/40 flex items-center justify-between text-xs text-[#0D2E1E] shadow-sm">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-[#059669]" />
                    <span className="font-bold text-[#0D2E1E] text-[11px] sm:text-xs">Manual de Bolso Anti-Desperdício</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#059669] bg-[#EBF5EE] px-2 py-0.5 rounded-full border border-[#059669]/30">
                    Correção em 10s
                  </span>
                </div>
              </div>
            </div>

            {/* Right/Bottom: Direct Explanation & 3 Solution Topics */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40 mb-3">
                  <Zap className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Entregável #2 • O Manual de Socorro</span>
                </div>
                <h3 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-2 leading-snug">
                  Guia de Ponto & Solução de Erros
                </h3>
                <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed font-normal">
                  O seu manual de socorro para nunca perder uma fornada. Sempre que tiver uma dúvida de ponto ou queima, consulte a tabela visual e conserte sua massa imediatamente sem perder matéria-prima.
                </p>
              </div>

              {/* 3 Visual Check Topics */}
              <div className="space-y-3.5">
                {errorSolutions.map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#FAFCFA] p-4 rounded-[18px] border border-[#0D2E1E]/10 hover:border-[#D4AF37]/50 shadow-xs transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#EBF5EE] text-[#059669] border border-[#059669]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[#0D2E1E] leading-snug">
                            {item.problem}
                          </h4>
                          <span className="text-[9px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9E6] px-2 py-0.5 rounded-full border border-[#D4AF37]/30 shrink-0">
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-xs text-[#476B55] leading-relaxed font-normal">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Micro-Copy Summary Box */}
              <div className="bg-[#EBF5EE] p-4 rounded-[18px] border border-[#059669]/20 flex items-center justify-between text-xs text-[#0D2E1E]">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">🛡️</span>
                  <span className="text-[11px] sm:text-xs text-[#0D2E1E] font-medium">
                    Elimine o risco de queimar incensos que soltam fumaça preta ou apagam no meio.
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

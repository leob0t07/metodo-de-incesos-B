import React from 'react';
import { BookOpen, Sparkles, Beaker, CheckCircle2, Flame, Layers, ArrowRight } from 'lucide-react';

export const MethodSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'ENTENDER',
      subtitle: 'Ingredientes e proporções',
      icon: BookOpen,
      description: 'Descubra a função de cada ingrediente botânico: resinas puras (breu, olíbano), ervas aromáticas, madeiras de sustentação e os aglutinantes naturais que dão a liga perfeita sem química sintética.',
      keyTakeaway: 'A fórmula da proporção áurea de queima contínua'
    },
    {
      number: '02',
      title: 'PREPARAR',
      subtitle: 'Da mistura ao ponto da massa',
      icon: Layers,
      description: 'Aprenda a moagem correta, a hidratação milimétrica com hidrolatos ou águas florais e o teste do toque para atingir a consistência sedosa de "argila viva" que nunca racha na secagem.',
      keyTakeaway: 'O Ponto de Argila: textura macia e maleável'
    },
    {
      number: '03',
      title: 'EXPERIMENTAR',
      subtitle: 'Combinações e testes de aroma',
      icon: Beaker,
      description: 'Domine a pirâmide olfativa artesanal: notas de topo (cítricos e florais), notas de corpo (herbais) e notas de fundo (resinas e madeiras). Crie assinaturas aromáticas que perfumam sem sufocar.',
      keyTakeaway: 'Harmonização de notas altas, médias e profundas'
    },
    {
      number: '04',
      title: 'PRODUZIR',
      subtitle: 'Primeira leva pronta e finalizada',
      icon: Flame,
      description: 'Modele varetas finas, cones tradicionais, cones backflow com fumaça cascata ou bastões de ervas amarradas. Aplique a técnica de secagem em esteira ventilada e faça sua primeira queima triunfal.',
      keyTakeaway: 'Secagem uniforme em 48h sem mofo ou trincas'
    }
  ];

  return (
    <section id="metodo-section" className="py-16 md:py-24 bg-[#F4F8F5] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Um caminho simples para dominar a alquimia dos incensos
          </h2>
          <p className="text-sm sm:text-base text-[#476B55] leading-relaxed">
            Estruturado em 4 etapas didáticas para qualquer pessoa sair do zero absoluto e produzir lotes de incensos com queima limpa e perfumada:
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                id={`passo-${index + 1}`}
                className="bg-white rounded-[24px] p-6 sm:p-7 border border-[#0D2E1E]/10 shadow-xs hover:shadow-md hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between relative group"
              >
                {/* Step number pill */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-[18px] bg-[#EBF5EE] text-[#059669] flex items-center justify-center border border-[#059669]/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-serif italic font-bold text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40">
                    PASSO {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif italic text-2xl font-bold text-[#0D2E1E] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[11px] font-bold text-[#B8860B] uppercase tracking-wider mb-3">
                    {step.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed mb-6 font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Key Takeaway box */}
                <div className="pt-4 border-t border-[#0D2E1E]/10 bg-[#F8FAF9] -mx-6 -mb-6 p-4 rounded-b-[24px] mt-2">
                  <div className="flex items-start gap-2 text-xs text-[#0D2E1E] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span><strong className="text-[#B8860B]">Foco:</strong> {step.keyTakeaway}</span>
                  </div>
                </div>

              </div>
            );
          })}

        </div>

        {/* CTA Strip */}
        <div className="mt-12 text-center">
          <a
            href="#oferta-section"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer uppercase tracking-wider"
          >
            <span>Dominar os 4 Passos no Pacote Completo</span>
            <span className="text-[#0A120E]">➔</span>
          </a>
        </div>

      </div>
    </section>
  );
};



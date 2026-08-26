import React from 'react';
import { Sparkles, Flame, CheckCircle, Clock, Shield, Award, Eye } from 'lucide-react';

export const ResultsSection: React.FC = () => {
  const formats = [
    {
      title: 'Varetas Tradicionais',
      subtitle: 'Clássicas em Bambu Fino',
      badge: 'Alquimia Oriental',
      burnTime: '45 a 65 minutos',
      smokeType: 'Fumaça fina e translúcida',
      description: 'Modelagem manual ou com régua aplicadora sobre varetas virgens de bambu. Queima contínua, linear e uniforme, sem deixar cinzas pretas de carvão.',
      idealFor: 'Purificação diária, meditação e aromatização contínua de salas e quartos.',
      tags: ['100% Madeira & Resina', 'Sem Cola Sintética', 'Fórmula Fina'],
      visualIcon: '🥢'
    },
    {
      title: 'Cones Backflow (Cascata)',
      subtitle: 'Fumaça Invertida Hipnótica',
      badge: 'Sensorial & Místico',
      burnTime: '25 a 35 minutos',
      smokeType: 'Cascata densa e aveludada',
      description: 'Cones com orifício interno milimétrico de pressão que forçam a fumaça resfriada a descer como uma cachoeira em incensários especiais de refluxo.',
      idealFor: 'Rituais de relaxamento visual, altares, spas e momentos de descompressão.',
      tags: ['Efeito Cascata Real', 'Resinas Pesadas', 'Aroma Concentrado'],
      visualIcon: '🌪️'
    },
    {
      title: 'Bastões de Ervas (Smudge)',
      subtitle: 'Defumação Xamânica Sagrada',
      badge: 'Tradição Ancestral',
      burnTime: 'Múltiplas queimas curtas',
      smokeType: 'Defumação herbal espessa',
      description: 'Amarrações aromáticas com fios de algodão puro entrelaçando ramos frescos de sálvia, alecrim, lavanda, cedro e pétalas de rosa desidratadas na sombra.',
      idealFor: 'Limpeza energética profunda de novos imóveis, pessoas e ambientes de cura.',
      tags: ['Fio 100% Algodão', 'Ervas do Jardim', 'Sem Combustível Químico'],
      visualIcon: '🌿'
    },
    {
      title: 'Tabletes Prensados & Palo Santo',
      subtitle: 'Defumadores Prensados a Frio',
      badge: 'Resinoso Puro',
      burnTime: '40 a 50 minutos',
      smokeType: 'Balsâmica e adocicada',
      description: 'Tabletes moldados e bastões aromáticos infundidos com pó de Palo Santo sustentável, Breu Branco amazônico e óleos botânicos aromaterapêuticos.',
      idealFor: 'Elevação vibratória, atração de harmonia, prosperidade e acolhimento.',
      tags: ['Manejo Sustentável', 'Resina Amazônica', 'Alta Durabilidade'],
      visualIcon: '🪵'
    }
  ];

  return (
    <section id="resultado-section" className="py-16 md:py-24 bg-[#FFFFFF] relative border-b border-[#0D2E1E]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quote / Highlight Phrase */}
        <div className="bg-gradient-to-br from-[#0D2E1E] to-[#14422B] rounded-[26px] p-8 sm:p-12 text-center text-white relative shadow-xl mb-16 border border-[#D4AF37]/40">
          <span className="text-3xl text-[#F5CF68] font-serif block mb-2">“</span>
          <h2 className="font-serif italic text-2xl sm:text-3xl md:text-4xl font-bold max-w-3xl mx-auto leading-snug mb-3 text-white">
            Saia do <span className="opacity-75 font-normal">‘eu queria aprender’</span> para o <span className="text-[#F5CF68] not-italic">‘eu fiz com minhas próprias mãos’</span>.
          </h2>
          <p className="text-xs sm:text-sm text-white/90 max-w-xl mx-auto font-normal">
            A sensação inigualável de acender uma vareta ou cone e saber que cada molécula aromática foi colhida, macerada e moldada por você.
          </p>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40 inline-block mb-3">
            Formatos & Resultados
          </span>
          <h3 className="font-serif italic text-3xl sm:text-4xl font-bold text-[#0D2E1E] leading-tight mb-3">
            O que você será capaz de produzir
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55]">
            O método ensina o domínio dos 4 formatos mais procurados do mercado botânico e terapêutico:
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formats.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FAFCFA] rounded-[24px] p-6 sm:p-8 border border-[#0D2E1E]/10 shadow-xs hover:shadow-md hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl p-2.5 rounded-[16px] bg-[#EBF5EE] border border-[#059669]/20">
                    {item.visualIcon}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40">
                    {item.badge}
                  </span>
                </div>

                <h4 className="font-serif italic text-2xl font-bold text-[#0D2E1E] mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] font-semibold text-[#B8860B] uppercase tracking-wider mb-4">
                  {item.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                {/* Specs Box */}
                <div className="bg-white rounded-[18px] p-3.5 border border-[#0D2E1E]/10 shadow-xs space-y-2 mb-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#476B55] flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                      Tempo de Queima:
                    </span>
                    <span className="font-bold text-[#0D2E1E]">{item.burnTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#476B55] flex items-center gap-1.5 font-medium">
                      <Flame className="w-3.5 h-3.5 text-[#059669]" />
                      Comportamento:
                    </span>
                    <span className="font-bold text-[#0D2E1E]">{item.smokeType}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#0D2E1E]/10">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-medium bg-[#EBF5EE] text-[#0D2E1E] px-2.5 py-1 rounded-full border border-[#059669]/20"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};



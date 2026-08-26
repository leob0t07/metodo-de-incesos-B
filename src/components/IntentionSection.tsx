import React from 'react';
import { Leaf, Gift, DollarSign, Check } from 'lucide-react';

interface IntentionSectionProps {
  onSelectTrack?: (track: string) => void;
}

export const IntentionSection: React.FC<IntentionSectionProps> = () => {
  const cards = [
    {
      id: 'voce' as const,
      badge: '🌿 AUTOCUIDADO & CASA',
      title: 'PARA VOCÊ',
      description: 'Um novo hobby relaxante para criar seus próprios aromas e purificar sua casa.',
      icon: Leaf,
      number: '1.',
      accentTag: 'Purificação & Paz',
      details: [
        'Aromaterapia pura sem enxaqueca',
        'Casa perfumada por dias com ervas secas',
        'Rituais de meditação, foco e sono profundo'
      ]
    },
    {
      id: 'presentear' as const,
      badge: '🎁 AFETO & MEMÓRIA',
      title: 'PARA PRESENTEAR',
      description: 'Criações artesanais e afetivas para encantar amigos e familiares.',
      icon: Gift,
      number: '2.',
      accentTag: 'Presentes Únicos',
      details: [
        'Presentes únicos feitos pelas suas mãos',
        'Tags botânicas personalizadas para cada pessoa',
        'Significado ancestral e carinho em cada queima'
      ]
    },
    {
      id: 'vender' as const,
      badge: '💰 RENDA & MARGEM ALTA',
      title: 'PARA VENDER',
      description: 'Transforme suas combinações em kits elegantes de alta margem de lucro.',
      icon: DollarSign,
      number: '3.',
      accentTag: 'Margem de até 500%',
      details: [
        'Custo baixíssimo por vareta/cone (centavos)',
        'Alta demanda em feiras, spas e lojas holísticas',
        'Guia de kits prontos para precificar e vender'
      ]
    }
  ];

  return (
    <section id="intencao-section" className="py-16 md:py-20 bg-[#F4F8F5] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif italic text-3xl sm:text-4xl font-bold text-[#0D2E1E] leading-tight mb-3">
            O que você gostaria de criar hoje?
          </h2>
          <p className="text-[#476B55] text-sm sm:text-base">
            O Método se adapta perfeitamente ao seu momento e aos seus objetivos:
          </p>
        </div>

        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.id}
                id={`card-intencao-${card.id}`}
                className="relative rounded-[24px] p-6 sm:p-7 border border-[#0D2E1E]/10 bg-white hover:border-[#D4AF37]/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl border border-[#D4AF37]/40 bg-[#FFF9E6] text-[#B8860B] flex items-center justify-center font-serif text-lg font-bold">
                        {card.number}
                      </div>
                      <div className="w-11 h-11 rounded-[16px] flex items-center justify-center bg-[#EBF5EE] text-[#059669]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#B8860B] tracking-wider uppercase bg-[#FFF9E6] px-2.5 py-1 rounded-full border border-[#D4AF37]/40">
                      {card.accentTag}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold text-[#B8860B] tracking-wider uppercase block mb-1">
                    {card.badge}
                  </span>

                  <h3 className="font-serif italic text-2xl font-bold text-[#0D2E1E] mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed mb-6 font-normal">
                    {card.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[#0D2E1E]/10">
                    {card.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#0D2E1E]">
                        <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Focus Advice Box */}
        <div className="mt-8 p-4 sm:p-5 rounded-[24px] bg-white border border-[#D4AF37]/30 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-[14px] bg-[#FFF9E6] text-[#B8860B] border border-[#D4AF37]/40 flex items-center justify-center shrink-0 text-lg">
              🌿
            </span>
            <div>
              <p className="text-xs font-bold text-[#0D2E1E] uppercase tracking-wide">
                Você pode começar por qualquer um dos caminhos
              </p>
              <p className="text-xs text-[#476B55]">
                O <strong className="text-[#0D2E1E]">Método Incensos Milenares</strong> cobre desde a primeira vareta para sua casa até a montagem de coleções artesanais para presentear ou vender.
              </p>
            </div>
          </div>
          <a
            href="#oferta-section"
            className="text-xs font-bold text-[#B8860B] hover:text-[#9A7B2C] shrink-0 flex items-center gap-1 hover:underline cursor-pointer uppercase tracking-wider"
          >
            Ver Pacotes Disponíveis ➔
          </a>
        </div>

      </div>
    </section>
  );
};



import React from 'react';
import { Check, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { CHECKOUT_BASIC_URL, CHECKOUT_COMPLETE_URL } from '../data/landingData';
import { trackInitiateCheckout } from '../utils/pixel';

export const PricingTable: React.FC = () => {
  const basicFeatures = [
    'Guia passo a passo ilustrado',
    '+50 fórmulas testadas',
    'Guia de ingredientes botânicos',
    'Guia de combinações de aromas',
    'Checklist primeira produção',
    'Lista de fornecedores recomendados',
    'Guia de presentes artesanais',
    'Acesso vitalício ao material'
  ];

  const completeFeatures = [
    'Tudo do Plano Básico incluído',
    'Guia Visual Prático em Alta Resolução',
    '+200 fórmulas e combinações completas',
    'Guia avançado de combinações e proporções',
    'Guia de presentes & kits decorativos',
    'Tabela de precificação automatizada',
    'Checklist passo a passo de primeira venda',
    'Lista VIP de fornecedores com desconto',
    'Grupo exclusivo de suporte para alunas',
    'Certificado digital de conclusão',
    'Acesso vitalício com todas as futuras atualizações'
  ];

  return (
    <section id="pricing-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
          ESCOLHA A MELHOR OPÇÃO
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          Comece hoje no seu próprio ritmo.
        </h2>
        <p className="text-base sm:text-lg text-[#6D675D]">
          Dois formatos pensados para atender desde quem quer apenas experimentar até quem deseja o acervo completo.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-5xl mx-auto items-stretch">
        {/* Basic Plan */}
        <div
          id="pricing-card-basic"
          className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D8] shadow-2xs hover:border-[#DED4C1] transition-all duration-200 flex flex-col justify-between"
        >
          <div className="space-y-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#6D675D] bg-[#F7F3EC] px-3 py-1 rounded-full border border-[#EFE7D8]">
                PLANO BÁSICO
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#292722] mt-3">
                PRIMEIROS INCENSOS
              </h3>
              <p className="text-xs text-[#6D675D] mt-1">
                Ideal para dar os primeiros passos e aprender a técnica inicial.
              </p>
            </div>

            {/* Price Box */}
            <div className="py-3 border-y border-[#EFE7D8]">
              <span className="text-xs text-[#6D675D] block">Pagamento único por</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-bold text-[#292722] font-editorial">R$ 19,99</span>
                <span className="text-xs text-[#6D675D]">vitalício</span>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#292722] uppercase tracking-wider block">
                O que está incluído:
              </span>
              <ul className="space-y-2.5">
                {basicFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#292722]/85">
                    <Check className="w-4 h-4 text-[#53634D] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4">
            <a
              id="plan-basic-cta"
              href={CHECKOUT_BASIC_URL}
              onClick={() => trackInitiateCheckout('Plano Básico - R$ 19,99', 19.99)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F7F3EC] hover:bg-[#EFE7D8] text-[#292722] border border-[#DED4C1] font-bold py-3.5 px-6 rounded-full transition-all duration-200 text-xs sm:text-sm uppercase tracking-wider"
            >
              <span>QUERO COMEÇAR</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-[11px] text-center text-[#6D675D] mt-2.5">
              Acesso imediato • 7 dias de garantia
            </p>
          </div>
        </div>

        {/* Complete Plan (Featured Bento Block) */}
        <div
          id="pricing-card-complete"
          className="lg:col-span-7 bg-[#53634D] text-white rounded-3xl p-6 sm:p-8 lg:p-9 border border-[#DED4C1]/30 shadow-md relative flex flex-col justify-between mt-4 lg:mt-0"
        >
          {/* Top Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#B18A54] text-[#292722] text-[10px] sm:text-[11px] font-bold px-3 sm:px-4 py-1 rounded-full shadow-xs uppercase tracking-wider sm:tracking-widest flex items-center gap-1.5 whitespace-nowrap z-10 max-w-[92%] justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#292722] shrink-0" />
            <span className="truncate sm:overflow-visible">MAIS ESCOLHIDO • EXPERIÊNCIA COMPLETA</span>
          </div>

          <div className="space-y-5 pt-2 sm:pt-0">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/90 bg-white/15 px-3 py-1 rounded-full border border-white/20 inline-block">
                PLANO COMPLETO
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 leading-tight break-words">
                MÉTODO INCENSOS MILENARES
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed">
                Acesso integral com +200 fórmulas, tabela de precificação, suporte e certificado.
              </p>
            </div>

            {/* Price Box */}
            <div className="py-3.5 border-y border-white/20 bg-white/10 rounded-2xl px-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div>
                  <span className="text-xs text-white/70 block">De <span className="line-through">R$ 147,00</span> por apenas:</span>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-editorial">R$ 27,99</span>
                    <span className="text-xs text-[#EFE7D8] font-bold uppercase tracking-wide">pagamento único</span>
                  </div>
                </div>
                <div className="bg-[#B18A54] text-[#292722] text-[11px] font-bold px-3 py-1.5 rounded-lg self-start sm:self-center shrink-0">
                  Por apenas R$ 8 a mais!
                </div>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#B18A54] shrink-0" />
                <span>Tudo o que você terá acesso:</span>
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                {completeFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-white/90 leading-snug">
                    <Check className="w-4 h-4 text-[#B18A54] shrink-0 mt-0.5 font-bold" />
                    <span className={`break-words ${idx === 0 ? 'font-bold text-white' : ''}`}>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/15">
            <a
              id="plan-complete-cta"
              href={CHECKOUT_COMPLETE_URL}
              onClick={() => trackInitiateCheckout('Plano Completo - R$ 27,99', 27.99)}
              className="w-full group inline-flex items-center justify-center gap-3 bg-white hover:bg-[#F7F3EC] text-[#374438] font-bold py-4 px-8 rounded-full shadow-md transition-all duration-200 text-xs sm:text-sm uppercase tracking-wider"
            >
              <span>QUERO O MÉTODO COMPLETO</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="flex items-center justify-center gap-3 text-xs text-white/75 mt-3 font-medium">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#B18A54]" />
                Garantia incondicional de 7 dias
              </span>
              <span>•</span>
              <span>Acesso imediato</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

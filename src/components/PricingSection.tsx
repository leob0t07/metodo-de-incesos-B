import React from 'react';
import { Check, Sparkles, ArrowRight, ShieldCheck, Star, Zap, Gift } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (plan: 'essencial' | 'completo') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="oferta-section" className="py-16 md:py-24 bg-[#FAFCFA] relative border-b border-[#0D2E1E]/10 scroll-mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.8rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Escolha como você quer começar
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed">
            Tenha em mãos o guia passo a passo para produzir seus primeiros incensos artesanais ainda hoje:
          </p>
        </div>

        {/* Pricing Cards (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Card 1: Essencial */}
          <div className="bg-white rounded-[26px] p-6 sm:p-8 border border-[#0D2E1E]/10 shadow-lg flex flex-col justify-between relative order-2 lg:order-1 hover:border-[#D4AF37]/50 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#476B55] bg-[#F4F8F5] px-3 py-1 rounded-full border border-[#0D2E1E]/10">
                  PLANO INICIAL
                </span>
                <span className="text-xs text-[#476B55]/70 line-through font-semibold">De R$ 67,00</span>
              </div>

              <h3 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-2 flex items-center gap-2">
                <span>🌿</span> ESSENCIAL
              </h3>
              <p className="text-xs sm:text-sm text-[#476B55] mb-6 font-normal">
                Para quem quer aprender a base teórica e produzir as primeiras fórmulas caseiras.
              </p>

              {/* Price Display */}
              <div className="mb-6 pb-6 border-b border-[#0D2E1E]/10">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs text-[#476B55] font-medium">Por apenas</span>
                  <span className="text-3xl sm:text-4xl font-serif italic font-bold text-[#0D2E1E]">R$ 19,99</span>
                </div>
                <span className="text-[11px] text-[#476B55] block mt-1">Pagamento único • Acesso imediato</span>
              </div>

              {/* Feature list */}
              <div className="space-y-3 mb-8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B]">O que está incluso:</p>
                <div className="flex items-start gap-2.5 text-xs text-[#0D2E1E]">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span><strong>Método Base</strong> de Alquimia Botânica</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#0D2E1E]">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span><strong>Guia de Ingredientes</strong>, Madeiras e Resinas</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#0D2E1E]">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span><strong>Fórmulas Básicas</strong> para o dia a dia (15 receitas)</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#0D2E1E]">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Garantia incondicional de 7 dias</span>
                </div>

                {/* Not included items */}
                <div className="pt-2 space-y-2 text-xs text-[#476B55]/50">
                  <div className="flex items-center gap-2">
                    <span className="text-xs">✕</span>
                    <span className="line-through">Biblioteca com +200 Fórmulas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs">✕</span>
                    <span className="line-through">Caderno de Testes de Laboratório</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs">✕</span>
                    <span className="line-through">Kit Transição para Vendas & Renda</span>
                  </div>
                </div>
              </div>
            </div>

            <a
              id="btn-plano-essencial"
              href="https://pay.cakto.com.br/tcigszt_1046784"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-full bg-[#EBF5EE] hover:bg-[#D8EBDD] text-[#0D2E1E] font-bold text-xs sm:text-sm border border-[#059669]/30 transition-all text-center cursor-pointer uppercase tracking-wider block"
            >
              Quero o Plano Essencial por R$ 19,99
            </a>
          </div>

          {/* Card 2: COMPLETO (DESTACADO / MAIS VENDIDO) */}
          <div className="bg-gradient-to-br from-[#0D2E1E] via-[#14422B] to-[#0D2E1E] rounded-[26px] p-6 sm:p-9 text-white border-2 border-[#D4AF37] shadow-xl relative flex flex-col justify-between order-1 lg:order-2 transform lg:-translate-y-2">
            
            {/* Top Most Sold Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] text-[#0A120E] text-[10px] font-bold py-1 px-4 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap">
              <Star className="w-3 h-3 fill-[#0A120E]" />
              MAIS ESCOLHIDO • PACOTE COMPLETO
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 pt-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5CF68] bg-[#091D13] px-3 py-1 rounded-full border border-[#D4AF37]/40">
                  EXPERIÊNCIA TOTAL
                </span>
                <span className="text-xs text-white/70 line-through font-semibold">De R$ 197,00</span>
              </div>

              <h3 className="font-serif italic text-3xl sm:text-4xl font-bold text-white mb-2 flex items-center gap-2">
                <span>⭐</span> COMPLETO
              </h3>
              <p className="text-xs sm:text-sm text-white/90 mb-6 font-normal">
                Tudo o que você precisa para criar incensos puros, dominar +200 receitas e lucrar se desejar.
              </p>

              {/* Price Display */}
              <div className="mb-6 pb-6 border-b border-[#D4AF37]/30">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-[#F5CF68] font-semibold">Oferta Especial:</span>
                  <span className="text-4xl sm:text-5xl font-serif italic font-bold text-white">R$ 27,99</span>
                </div>
                <span className="text-[10px] text-white/80 block mt-1">Apenas R$ 8,00 de diferença pelo acervo inteiro</span>
              </div>

              {/* Feature list */}
              <div className="space-y-2.5 mb-8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#F5CF68] flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Tudo do Essencial + Super Bônus:
                </p>

                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Tudo do Pacote Essencial</strong> (Método Base + Guia)</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Biblioteca +200 Fórmulas</strong> (Florais, Herbais, Resinosos, etc.)</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Caderno de Testes de Laboratório</strong> (Ficha de Ponto)</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Guia Visual de Varetas, Cones & Bastões</strong></span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Checklist Guiado de Primeira Produção</strong></span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Kit Transição para Vendas</strong> (Tags, Margens e Kits)</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-white">
                  <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />
                  <span><strong>Acesso Vitalício</strong> + Atualizações Futuras</span>
                </div>
              </div>
            </div>

            <a
              id="btn-plano-completo"
              href="https://pay.cakto.com.br/34rnsrh_1046784"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 group cursor-pointer uppercase tracking-wider text-center"
            >
              <span>QUERO O PACOTE COMPLETO POR R$ 27,99</span>
              <span className="text-[#0A120E] group-hover:translate-x-1 transition-transform">➔</span>
            </a>
          </div>

        </div>

        {/* Security badges row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-[#476B55]">
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#059669]" />
            Compra 100% Segura & Criptografada
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 font-medium">
            <Zap className="w-4 h-4 text-[#B8860B]" />
            Acesso Liberado em Menos de 1 Minuto
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 font-medium">
            <Gift className="w-4 h-4 text-[#B8860B]" />
            Garantia Total de 7 Dias
          </span>
        </div>

      </div>
    </section>
  );
};



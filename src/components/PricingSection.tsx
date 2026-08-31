import React from 'react';
import { ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { PLANS, VALUE_REINFORCEMENT } from '../data/content';

interface PricingSectionProps {
  onSelectCompleto: () => void;
  onSelectEssencial: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectCompleto,
  onSelectEssencial
}) => {
  return (
    <section id="precos" className="py-16 md:py-24 bg-[#0D1F14] border-b border-[#D4A62E]/20 relative overflow-hidden text-[#FAF8F3]">
      
      {/* Background illumination */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-[radial-gradient(ellipse_at_center,rgba(212,166,46,0.12),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-black/40 shadow-sm">
            <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Oferta Especial de Lançamento
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight mb-6">
            Escolha como você{' '}
            <span className="text-[#D4A62E]">quer começar</span>
          </h2>

          {/* Reforço de Valor */}
          <div className="p-4 sm:p-5 rounded-xl bg-black/40 border border-[#D4A62E]/30 shadow-md max-w-3xl mx-auto backdrop-blur-sm">
            <div className="text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold mb-2">
              Tudo isso incluso no método:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-white/80">
              {VALUE_REINFORCEMENT.map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5 font-medium">
                  <span className="text-[#D4A62E] font-bold">✓</span>
                  <span>{item}</span>
                  {idx < VALUE_REINFORCEMENT.length - 1 && (
                    <span className="text-[#D4A62E]/30 hidden sm:inline">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch mt-8">
          
          {/* Plano COMPLETO (Mais Escolhido - Coluna de Destaque) */}
          <div className="lg:col-span-7 bg-white/5 border-2 border-[#D4A62E] rounded-xl p-6 sm:p-8 relative shadow-2xl backdrop-blur-sm flex flex-col justify-between order-1 lg:order-2">
            
            {/* Top Badge */}
            <div className="absolute -top-3 right-6 bg-[#D4A62E] text-[#0D1F14] text-[10px] sm:text-xs font-black px-4 py-1 rounded-full uppercase tracking-tighter shadow-md">
              ⭐ Mais Escolhido
            </div>

            <div>
              {/* Card Header */}
              <div className="mb-4 pt-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-1">
                  {PLANS.completo.name}
                </h3>
                <p className="text-xs text-white/70">
                  A formação botânica definitiva com acervo completo de +50 fórmulas
                </p>
              </div>

              {/* Price Display */}
              <div className="my-5 p-4 rounded-lg bg-black/40 border border-[#D4A62E]/30">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-5xl font-bold text-[#D4A62E] font-serif">
                    {PLANS.completo.price}
                  </span>
                  <span className="text-xs line-through text-white/40 uppercase">
                    {PLANS.completo.originalPrice}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-white/60">
                  Pagamento único · Acesso vitalício imediato
                </div>
              </div>

              {/* Features List */}
              <ul className="text-[12px] sm:text-sm space-y-2.5 mb-6 text-white/90">
                {PLANS.completo.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#D4A62E] font-bold">✓</span>
                    <span className="leading-snug">{feat.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-[#D4A62E]/30">
              <button
                onClick={onSelectCompleto}
                className="w-full bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black py-4 px-6 rounded-lg uppercase tracking-widest text-xs sm:text-sm transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>{PLANS.completo.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-[#0D1F14] group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-white/60">
                <span className="flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#D4A62E]" /> Compra 100% Segura
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#D4A62E]" /> 7 Dias de Garantia
                </span>
              </div>
            </div>

          </div>

          {/* Plano ESSENCIAL (Básico com itens riscados) */}
          <div className="lg:col-span-5 bg-black/40 border border-white/10 rounded-xl p-6 sm:p-7 backdrop-blur-sm flex flex-col justify-between order-2 lg:order-1 opacity-85 hover:opacity-100 transition-opacity">
            
            <div>
              {/* Card Header */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-tight text-white">
                    {PLANS.essencial.name}
                  </h3>
                  <p className="text-xs text-white/60">Apenas o método base de preparo</p>
                </div>
                <div className="text-xl font-bold font-serif text-white">
                  {PLANS.essencial.price}
                </div>
              </div>

              {/* Features List with Strikethrough for excluded items */}
              <ul className="text-xs space-y-2 mb-6 text-white/70">
                {PLANS.essencial.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 ${
                      feat.included ? 'text-white/90 font-medium' : 'text-white/40 line-through'
                    }`}
                  >
                    <span className={feat.included ? 'text-[#D4A62E] font-bold' : 'text-white/30'}>
                      {feat.included ? '✓' : '✕'}
                    </span>
                    <span>{feat.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button (Triggers Downsell Modal) */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={onSelectEssencial}
                className="w-full border border-white/30 hover:border-white/60 py-3 text-xs uppercase tracking-widest text-white hover:bg-white/5 font-bold rounded-lg transition-colors cursor-pointer"
              >
                {PLANS.essencial.ctaText}
              </button>

              <div className="flex items-center justify-center gap-3 mt-3 text-[10px] text-white/50">
                <span>✓ Acesso Imediato</span>
                <span>·</span>
                <span>🛡 Garantia 7 Dias</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};


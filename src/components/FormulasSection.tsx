import React from 'react';
import { Sparkles, BookOpen, Clock, Flame, CheckCircle, ShieldCheck } from 'lucide-react';
import acervoImg from '../assets/images/acervo_formulas_1787680059203.jpg';

export const FormulasSection: React.FC = () => {
  const aromaticFamilies = [
    { label: 'Florais', icon: '🌸', desc: 'Lavanda, Camomila, Jasmim & Rosas' },
    { label: 'Herbais', icon: '🌿', desc: 'Alecrim, Sálvia, Hortelã & Manjericão' },
    { label: 'Amadeirados', icon: '🪵', desc: 'Sândalo, Cedro, Canela & Noz-Moscada' },
    { label: 'Resinosos', icon: '🌱', desc: 'Breu Branco, Mirra, Olíbano & Benjoim' },
    { label: 'Cítricos', icon: '🍊', desc: 'Capim-Limão, Laranja Doce & Bergamota' },
  ];

  return (
    <section id="formulas-section" className="py-16 md:py-24 bg-[#FAFCFA] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Biblioteca de +200 Fórmulas Com Gramagem Exata
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed font-normal">
            Fórmulas testadas para você nunca desperdiçar matéria-prima.
          </p>
        </div>

        {/* Deliverable 1 Main Grid: Large Visual + Content */}
        <div className="bg-white rounded-[28px] p-6 sm:p-8 md:p-10 border border-[#0D2E1E]/10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left/Top: Large UGC Workbench Visual Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[22px] overflow-hidden border border-[#D4AF37]/30 shadow-md group bg-[#F4F8F5]">
                <img
                  src={acervoImg}
                  alt="Acervo de +200 Fórmulas Botânicas no Tablet e Celular na Bancada"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-square object-cover object-center group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E1E]/70 via-transparent to-transparent opacity-60 pointer-events-none" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-[16px] border border-[#D4AF37]/40 flex items-center justify-between text-xs text-[#0D2E1E] shadow-sm">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#B8860B]" />
                    <span className="font-bold text-[#0D2E1E] text-[11px] sm:text-xs">Acervo Completo em PDF + E-book</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#B8860B] bg-[#FFF9E6] px-2 py-0.5 rounded-full border border-[#D4AF37]/40">
                    +200 Receitas
                  </span>
                </div>
              </div>
            </div>

            {/* Right/Bottom: Direct Explanation & Badges */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Entregável #1 • O Acervo Alquímico</span>
                </div>
                <h3 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-2 leading-snug">
                  Biblioteca de +200 Fórmulas Com Gramagem Exata
                </h3>
                <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed font-normal">
                  Fórmulas testadas para você nunca desperdiçar matéria-prima. Cada receita traz as medidas precisas de bases, ervas, resinas e aglutinantes naturais para acender com facilidade e manter o aroma puro.
                </p>
              </div>

              {/* Badges of Aromatic Families */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8860B] block">
                  Famílias Aromáticas Incluídas no Acervo:
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {aromaticFamilies.map((family, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAFCFA] p-3 rounded-[16px] border border-[#0D2E1E]/10 flex items-start gap-2.5 hover:border-[#D4AF37]/50 shadow-xs transition-colors"
                    >
                      <span className="text-xl shrink-0">{family.icon}</span>
                      <div>
                        <span className="text-xs font-bold text-[#0D2E1E] block">
                          {family.label}
                        </span>
                        <span className="text-[10px] text-[#476B55] block leading-tight">
                          {family.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Micro-copy Highlighting Specifications */}
              <div className="bg-[#FAFCFA] p-4 rounded-[18px] border border-[#0D2E1E]/10 flex items-center gap-3.5 shadow-xs">
                <div className="w-10 h-10 rounded-[12px] bg-[#EBF5EE] text-[#059669] flex items-center justify-center shrink-0 border border-[#059669]/20">
                  <Clock className="w-5 h-5" />
                </div>
                <p className="text-xs text-[#0D2E1E] font-medium leading-relaxed">
                  "Receitas balanceadas para diferentes formatos, com tempos de queima que podem variar de <strong>45 a 70 minutos</strong> conforme a receita e o formato escolhido."
                </p>
              </div>

              {/* Callout Link */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="#oferta-section"
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs rounded-full shadow-md hover:shadow-lg transition-all text-center uppercase tracking-wider cursor-pointer"
                >
                  Garantir o Acervo com +200 Fórmulas ➔
                </a>
                <span className="text-[11px] text-[#476B55] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  Incluso no Pacote Completo
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

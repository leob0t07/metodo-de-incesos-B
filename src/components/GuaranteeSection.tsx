import React from 'react';
import { ShieldCheck, Sparkles, CheckCircle2, HeartHandshake } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section id="garantia-section" className="py-16 md:py-20 bg-[#FFFFFF] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FAFCFA] rounded-[26px] p-8 sm:p-12 border border-[#0D2E1E]/10 shadow-lg relative overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center gap-8">
          
          {/* Golden Shield Icon Emblem */}
          <div className="shrink-0 relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[22px] bg-gradient-to-br from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-[20px] bg-white flex flex-col items-center justify-center text-center p-2 border border-[#D4AF37]/30">
                <ShieldCheck className="w-9 h-9 text-[#B8860B] mb-0.5" />
                <span className="text-[10px] font-bold tracking-widest text-[#B8860B] uppercase">7 DIAS</span>
                <span className="text-[8px] text-[#0D2E1E]/70 font-semibold uppercase">Garantido</span>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="flex-1">
            <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-3 leading-snug">
              Experimente por 7 dias. Se não aprender a criar seus incensos, devolvemos 100% do seu dinheiro.
            </h2>

            <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed mb-4 font-normal">
              Acesse o método, baixe o acervo de fórmulas, teste na sua cozinha e sinta os aromas. Se por qualquer razão você achar que não valeu a pena, basta um único clique ou e-mail para nossa equipe e estornamos cada centavo, sem perguntas e sem complicações.
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-[#B8860B] font-semibold">
              <span className="flex items-center gap-1.5 text-[#059669]">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                Reembolso 100% Imediato
              </span>
              <span className="flex items-center gap-1.5 text-[#B8860B]">
                <HeartHandshake className="w-4 h-4 text-[#B8860B]" />
                Risco Zero para Você
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};



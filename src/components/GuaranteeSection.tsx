import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section id="guarantee-section" className="py-16 md:py-20 bg-white border-b border-[#6D675D]/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F7F3EC] rounded-3xl p-8 sm:p-12 border border-[#6D675D]/20 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
            {/* Visual Seal Icon */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#374438] text-[#EFE7D8] flex flex-col items-center justify-center p-2 shrink-0 border-4 border-[#B18A54]/40 shadow-lg">
              <ShieldCheck className="w-8 h-8 text-[#B18A54] mb-1" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#EFE7D8]/80">GARANTIA</span>
              <span className="text-sm font-bold font-editorial text-white">7 DIAS</span>
            </div>

            {/* Text details */}
            <div className="space-y-3 flex-1">
              <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#53634D]/10 text-[#53634D] uppercase tracking-wider">
                COMPROMISSO & TRANQUILIDADE
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#292722]">
                Comece sem pressão.
              </h2>

              <p className="text-sm sm:text-base text-[#6D675D] leading-relaxed">
                Conheça o material, explore o método e comece seus estudos. Se dentro do prazo de garantia você entender que o produto não é para você, poderá solicitar a devolução conforme as condições da oferta.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-medium text-[#292722]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#53634D]" />
                  Sem burocracia desnecessária
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#53634D]" />
                  Processamento 100% seguro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

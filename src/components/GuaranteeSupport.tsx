import React from 'react';
import { ShieldCheck, MessageCircle } from 'lucide-react';

export const GuaranteeSupport: React.FC = () => {
  return (
    <section className="py-12 bg-[#0D1F14] border-b border-[#D4A62E]/20 text-[#FAF8F3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Garantia */}
          <div className="p-6 rounded-xl bg-white/5 border border-[#D4A62E]/30 flex items-center gap-4 shadow-xl backdrop-blur-sm">
            <div className="w-12 h-12 rounded-lg bg-black/40 border border-[#D4A62E]/40 flex items-center justify-center text-[#D4A62E] flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg font-bold text-white uppercase tracking-wide">
                Garantia de 7 Dias
              </h4>
              <p className="text-xs sm:text-sm text-white/70 mt-0.5">
                Experimente sem risco. Se você não amar o método, devolvemos 100% do seu dinheiro.
              </p>
            </div>
          </div>

          {/* Suporte */}
          <div className="p-6 rounded-xl bg-white/5 border border-[#D4A62E]/30 flex items-center gap-4 shadow-xl backdrop-blur-sm">
            <div className="w-12 h-12 rounded-lg bg-black/40 border border-[#D4A62E]/40 flex items-center justify-center text-[#D4A62E] flex-shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg font-bold text-white uppercase tracking-wide">
                Suporte Humanizado
              </h4>
              <p className="text-xs sm:text-sm text-white/70 mt-0.5">
                Tire suas dúvidas com uma pessoa real da nossa equipe de alquimistas botânicas.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


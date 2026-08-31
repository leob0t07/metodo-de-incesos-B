import React from 'react';
import { Award, Feather } from 'lucide-react';

export const AuthorSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0D1F14] border-b border-[#D4A62E]/20 relative overflow-hidden text-[#FAF8F3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-white/5 rounded-2xl border border-[#D4A62E]/30 p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-sm">
          
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            
            {/* Author Portrait */}
            <div className="relative flex-shrink-0">
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-xl overflow-hidden border-2 border-[#D4A62E] shadow-2xl">
                <img
                  src="/assets/expert.jpeg"
                  alt="Juliana Silveira - Pesquisadora Botânica e Mentora Alquimista"
                  className="w-full h-full object-cover object-center filter contrast-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 px-3 py-1 rounded-lg bg-black border border-[#D4A62E] text-[10px] sm:text-xs font-bold text-[#D4A62E] flex items-center gap-1.5 shadow-xl uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-[#D4A62E]" />
                <span>7+ Anos de Prática</span>
              </div>
            </div>

            {/* Author Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block border border-[#D4A62E] px-3 py-0.5 mb-3 w-fit bg-black/40 shadow-sm">
                <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
                  Sua Mentora Alquimista
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 uppercase tracking-tight">
                Juliana Silveira
              </h3>

              <div className="text-xs sm:text-sm font-semibold text-[#D4A62E] mb-6 flex flex-wrap items-center justify-center md:justify-start gap-2 uppercase tracking-wider">
                <span>Pesquisadora Botânica</span>
                <span>·</span>
                <span>Fundadora do Método</span>
                <span>·</span>
                <span className="text-white">7+ Anos de Prática</span>
              </div>

              <blockquote className="relative p-4 rounded-xl bg-black/40 border-l-2 border-[#D4A62E] text-sm sm:text-base md:text-lg text-white/90 font-serif italic leading-relaxed">
                "Há 7 anos dedicada ao estudo dos incensos botânicos e à preservação da medicina aromática natural."
              </blockquote>

              <p className="mt-4 text-xs sm:text-sm text-white/70 leading-relaxed">
                Após anos de pesquisas, testes de proporções de queima e catalogação de resinas nativas e orientais, desenvolveu uma metodologia à prova de erros para que qualquer pessoa possa criar incensos botânicos puros, seguros e com acabamento profissional.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};


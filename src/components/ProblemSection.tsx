import React from 'react';
import { XCircle, CheckCircle2, AlertTriangle, Sparkles, Scale } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section id="problema-section" className="py-16 md:py-24 bg-[#FFFFFF] relative overflow-hidden border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            Você já tentou fazer incensos antes e eles apagaram em 10 segundos?
          </h2>
          <p className="text-sm sm:text-base text-[#476B55] leading-relaxed">
            Se você já tentou misturar pós secos vendo receitas aleatórias na internet, provavelmente se deparou com estes três grandes pesadelos:
          </p>
        </div>

        {/* 3 Visual Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Problem 1 */}
          <div className="bg-[#FAFCFA] rounded-[24px] p-6 sm:p-7 border border-rose-200 shadow-xs relative overflow-hidden group hover:border-rose-400 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-[18px] bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mb-4">
              <span className="text-lg font-bold">✖</span>
            </div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Erro Clássico 01</span>
            </div>
            <h3 className="font-serif italic text-xl font-bold text-[#0D2E1E] mb-2">
              Massa esfarelada ou grudenta
            </h3>
            <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed">
              Você tenta enrolar na vareta ou moldar o cone, mas ela racha toda na secagem, vira pó na mão ou gruda tanto nos dedos que se torna impossível de modelar.
            </p>
          </div>

          {/* Problem 2 */}
          <div className="bg-[#FAFCFA] rounded-[24px] p-6 sm:p-7 border border-rose-200 shadow-xs relative overflow-hidden group hover:border-rose-400 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-[18px] bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mb-4">
              <span className="text-lg font-bold">✖</span>
            </div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Erro Clássico 02</span>
            </div>
            <h3 className="font-serif italic text-xl font-bold text-[#0D2E1E] mb-2">
              Aroma com cheiro de mato queimado
            </h3>
            <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed">
              As ervas cheiram maravilhoso quando estão no pote, mas ao acender o incenso, o perfume some e sobra apenas cheiro acre de fumaça sufocante e folhas torradas.
            </p>
          </div>

          {/* Problem 3 */}
          <div className="bg-[#FAFCFA] rounded-[24px] p-6 sm:p-7 border border-rose-200 shadow-xs relative overflow-hidden group hover:border-rose-400 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-[18px] bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mb-4">
              <span className="text-lg font-bold">✖</span>
            </div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Erro Clássico 03</span>
            </div>
            <h3 className="font-serif italic text-xl font-bold text-[#0D2E1E] mb-2">
              Varetas tóxicas que causam dor de cabeça
            </h3>
            <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed">
              Incenso de supermercado usa pó de carvão mineral, fixadores sintéticos e pólvora. Em vez de purificar sua energia, poluem seu ar e atacam suas vias respiratórias.
            </p>
          </div>

        </div>

        {/* The Epiphany / Solution Banner */}
        <div className="bg-gradient-to-br from-[#0D2E1E] to-[#14422B] rounded-[26px] p-7 sm:p-10 text-white relative overflow-hidden shadow-xl border border-[#D4AF37]/35">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center p-2.5 rounded-[16px] bg-[#FFF9E6] text-[#B8860B] border border-[#D4AF37]/40 mb-4 shadow-sm">
              <Scale className="w-6 h-6" />
            </div>
            
            <h3 className="font-serif italic text-2xl sm:text-3xl font-bold mb-4 text-white leading-snug">
              O problema não é você, é a falta da <span className="text-[#F5CF68] not-italic">proporção exata</span> entre base, aroma e aglutinante.
            </h3>
            
            <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed mb-6 font-normal">
              Fazer incenso não é mágica e nem tentativa e erro: é uma <strong>alquimia milenar baseada em 3 pilares</strong>. Quando você aprende a régua de equilíbrio de aglutinantes botânicos e combustão natural, você nunca mais desperdiça 1 grama de resina e nunca mais vê uma vareta se apagar.
            </p>

            <div className="inline-flex items-center gap-2 bg-[#091D13] border border-[#D4AF37]/40 px-4 py-2 rounded-full text-xs font-semibold text-[#F5CF68]">
              <Sparkles className="w-4 h-4 text-[#F5CF68]" />
              <span>O Método Incensos Milenares simplifica e desmistifica toda essa alquimia para você.</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};



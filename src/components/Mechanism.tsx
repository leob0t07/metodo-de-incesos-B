import React from 'react';
import { Layers, Sparkles, Droplets, BookOpen } from 'lucide-react';

export const Mechanism: React.FC = () => {
  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 bg-[#0D1F14] border-b border-[#D4A62E]/20 relative overflow-hidden text-[#FAF8F3]">
      {/* Background ornamentation */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[radial-gradient(circle,rgba(212,166,46,0.08),transparent_70%)] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(18,48,28,0.3),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-black/40 shadow-sm">
            <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              A Revelação Alquímica
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight mb-6">
            O problema não é você, é a falta da{' '}
            <span className="text-[#D4A62E]">
              proporção exata
            </span>{' '}
            entre base, aroma e aglutinante.
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-white/75 leading-relaxed">
            Fazer incenso não é dom nem sorte. É uma alquimia simples de <strong className="text-white font-semibold">3 pilares essenciais</strong>. Quando você aprende o equilíbrio certo, sua vareta nunca mais se apaga e seu aroma nunca mais some na queima.
          </p>
        </div>

        {/* 3 Pillars Alchemical Graphic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Pilar 1: Base */}
          <div className="relative p-6 rounded-xl bg-white/5 border border-[#D4A62E]/30 shadow-xl group hover:border-[#D4A62E]/60 transition-all duration-300 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-black/40 border border-[#D4A62E]/40 flex items-center justify-center text-[#D4A62E] mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold mb-1">
              Pilar 01
            </div>
            <h3 className="font-serif text-xl font-bold uppercase text-white mb-2 tracking-wide">
              Base Botânica
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Madeiras sagradas, pós de plantas e elementos de combustão limpa que mantêm a brasa acesa continuamente sem cheiro de carvão.
            </p>
          </div>

          {/* Pilar 2: Aroma */}
          <div className="relative p-6 rounded-xl bg-white/5 border-2 border-[#D4A62E] shadow-2xl group hover:border-[#D4A62E] transition-all duration-300 transform md:-translate-y-2 backdrop-blur-sm">
            <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-[#D4A62E] text-[#0D1F14] text-[10px] font-black uppercase tracking-wider">
              Coração da Fórmula
            </div>
            <div className="w-10 h-10 rounded-lg bg-black/40 border border-[#D4A62E]/50 flex items-center justify-center text-[#D4A62E] mb-4">
              <Droplets className="w-5 h-5" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold mb-1">
              Pilar 02
            </div>
            <h3 className="font-serif text-xl font-bold uppercase text-white mb-2 tracking-wide">
              Aroma & Resinas
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Ervas medicinais secas e resinas ricas (olíbano, mirra, breu) que liberam notas perfumadas medicinais autênticas e duradouras.
            </p>
          </div>

          {/* Pilar 3: Aglutinante */}
          <div className="relative p-6 rounded-xl bg-white/5 border border-[#D4A62E]/30 shadow-xl group hover:border-[#D4A62E]/60 transition-all duration-300 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-black/40 border border-[#D4A62E]/40 flex items-center justify-center text-[#D4A62E] mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold mb-1">
              Pilar 03
            </div>
            <h3 className="font-serif text-xl font-bold uppercase text-white mb-2 tracking-wide">
              Aglutinante Natural
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Gomas e ligas botânicas naturais na medida exata para dar plasticidade perfeita, sem esfarelar a massa e sem trincar na secagem.
            </p>
          </div>

        </div>

        {/* Prévia Box */}
        <div className="p-6 sm:p-7 rounded-xl bg-black/40 border border-[#D4A62E]/40 relative shadow-xl text-center md:text-left flex flex-col md:flex-row items-center gap-6 backdrop-blur-sm">
          <div className="w-12 h-12 rounded-xl bg-[#0D1F14] border border-[#D4A62E]/40 flex items-center justify-center flex-shrink-0 text-[#D4A62E]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-widest text-[#D4A62E] font-bold mb-1">
              O Que Você Leva
            </div>
            <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed">
              Neste método você recebe o passo a passo completo — do primeiro incenso ao guia de correção de erros, incluindo <strong className="text-[#D4A62E] font-semibold">mais de 50 fórmulas prontas</strong> para você nunca começar do zero.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};


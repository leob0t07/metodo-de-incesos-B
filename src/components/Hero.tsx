import React from 'react';
import { ArrowRight, Star, BookOpen } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
  onOpenPreview?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick, onOpenPreview }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-10 md:pt-14 md:pb-14 bg-[#0D1F14] text-[#FAF8F3]">
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,rgba(212,166,46,0.15),transparent_70%)] pointer-events-none" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(20,60,35,0.3),transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-10 md:mb-12">
          
          {/* Badge */}
          <div className="inline-block border border-[#D4A62E] px-4 py-1.5 mb-6 w-fit bg-black/40 shadow-sm">
            <span className="text-[#D4A62E] text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Alquimia Botânica 100% Pura
            </span>
          </div>

          {/* H1 Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold uppercase leading-[1.12] mb-5 tracking-tight text-[#FAF8F3]">
            Transforme ervas e aromas em{' '}
            <span className="text-[#D4A62E]">
              incensos puros
            </span>{' '}
            e artesanais
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base md:text-lg text-white/75 leading-relaxed max-w-2xl mb-8">
            Aprenda a fazer incensos artesanais mesmo começando do zero. Sem carvão, sem química e sem apagar no meio — neste guia eu mostro que fazer incenso exige a <span className="text-[#D4A62E] font-semibold">proporção certa</span> entre base, aroma e aglutinante.
          </p>

          {/* 3 Step Summary Highlight */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-8 border-l-2 border-[#D4A62E]/40 pl-4 sm:pl-6 text-left max-w-xl w-full">
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-[#D4A62E] font-bold">1.</div>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-tight text-white/90">Entenda as Proporções</p>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-[#D4A62E] font-bold">2.</div>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-tight text-white/90">Prepare e Molde</p>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-[#D4A62E] font-bold">3.</div>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-tight text-white/90">Seque e Queime</p>
            </div>
          </div>

          {/* Primary CTA and Book Preview Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-lg mx-auto">
            <button
              onClick={onCtaClick}
              className="w-full sm:flex-1 px-8 py-4 bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black text-xs sm:text-sm rounded-lg uppercase tracking-widest transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Quero ter acesso ao guia agora</span>
              <ArrowRight className="w-4 h-4 text-[#0D1F14] group-hover:translate-x-1 transition-transform" />
            </button>

            {onOpenPreview && (
              <button
                type="button"
                onClick={onOpenPreview}
                className="w-full sm:w-auto px-6 py-4 bg-black/50 hover:bg-black/80 border border-[#D4A62E]/50 hover:border-[#D4A62E] text-[#D4A62E] font-bold text-xs sm:text-sm rounded-lg uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
              >
                <BookOpen className="w-4 h-4 text-[#D4A62E]" />
                <span>Ver exemplo do guia</span>
              </button>
            )}
          </div>

          {/* Social Proof */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-white/70">
            <div className="flex flex-col items-center sm:items-start text-left">
              <div className="flex text-[#D4A62E] text-sm">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#D4A62E] text-[#D4A62E]" />
                ))}
              </div>
              <p className="text-[10px] uppercase tracking-widest text-white/60 mt-0.5">+4.850 alquimistas formados</p>
            </div>
            <div className="h-7 w-px bg-white/20 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/expert.jpeg"
                  alt="Juliana Silveira"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[10px] text-left">
                <span className="font-bold text-white block">Juliana Silveira</span>
                <span className="text-white/60">Pesquisadora Botânica</span>
              </p>
            </div>
          </div>

        </div>

        {/* Hero Visual Showcase */}
        <div className="relative max-w-4xl mx-auto rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#D4A62E]/40 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-black/60">
          <div className="aspect-[16/10] sm:aspect-[21/11] md:aspect-[16/9] w-full relative">
            <img
              src="/assets/header_artisan.jpg"
              alt="Artesã preparando incensos botânicos artesanais à mão com resinas puras, ervas selecionadas e cones"
              className="w-full h-full object-cover object-center filter brightness-95 contrast-105"
              referrerPolicy="no-referrer"
            />
            {/* Subtle Gradient Overlays for luxurious botanical ambiance */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F14] via-transparent to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D1F14]/50 via-transparent to-[#0D1F14]/50" />
            
            {/* Floating Tag in the image corner */}
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:left-6 sm:bottom-6 bg-black/85 backdrop-blur-md border border-[#D4A62E]/50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-left shadow-2xl max-w-md">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#D4A62E] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#D4A62E] font-black">
                  Prática Artesanal & Natural
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/95 font-medium leading-tight">
                Processo 100% manual com resinas puras, ervas aromáticas e aglutinantes botânicos.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};


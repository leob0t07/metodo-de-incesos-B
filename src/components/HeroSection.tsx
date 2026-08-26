import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Flame, Star, Award, Heart, Leaf } from 'lucide-react';
import heroWomanCrafting from '../assets/images/hero_woman_crafting_1787749456285.jpeg';
import ugcCamila from '../assets/images/ugc_camila_1787688004712.jpg';
import ugcMarcos from '../assets/images/ugc_marcos_1787688017388.jpg';
import ugcFernanda from '../assets/images/ugc_fernanda_1787688029679.jpg';

interface HeroSectionProps {
  onCtaClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCtaClick }) => {
  return (
    <section id="hero-section" className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 bg-[#FAFCFA] border-b border-[#0D2E1E]/10">
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-[#0D2E1E]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          
          {/* Text Column */}
          <div className="flex-1 text-center lg:text-left">
            
            {/* 1. Badge superior */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF5EE] border border-[#D4AF37]/40 text-[#0D2E1E] text-xs font-semibold tracking-wide mb-5 shadow-xs">
              <span className="text-base">🌿</span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#0D2E1E]">ALQUIMIA BOTÂNICA 100% PURA</span>
            </div>

            {/* 2. Headline */}
            <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold text-[#0D2E1E] leading-[1.16] tracking-tight mb-4">
              Transforme ervas e aromas em{' '}
              <span className="text-[#B8860B] not-italic text-gold-gradient">incensos puros</span> e artesanais.
            </h1>

            {/* Imagem Prática do Método / Mulher Alquimista */}
            <div className="my-6 rounded-[24px] overflow-hidden border border-[#D4AF37]/35 shadow-lg bg-white p-1.5 group max-w-xl mx-auto lg:mx-0">
              <div className="relative rounded-[20px] overflow-hidden bg-[#F4F8F5]">
                <img
                  src={heroWomanCrafting}
                  alt="Alquimista preparando incensos botânicos artesanais na bancada de trabalho com guias e acervo"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover object-center group-hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>

            {/* 3. Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-[#244B36] leading-relaxed mb-7 max-w-2xl mx-auto lg:mx-0 font-normal">
              Sem carvão, sem química e sem apagar no meio. Aprenda a preparar, combinar e finalizar seus próprios incensos botânicos na sua cozinha.
            </p>

            {/* Bullet value points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8 text-left max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm text-[#0D2E1E]">
              <div className="flex items-center gap-2.5 bg-white p-3 rounded-[18px] border border-[#0D2E1E]/10 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="font-medium">Queima contínua sem apagar</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-3 rounded-[18px] border border-[#0D2E1E]/10 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="font-medium">Zero carvão mineral tóxico</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-3 rounded-[18px] border border-[#0D2E1E]/10 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="font-medium">Varetas, cones e bastões</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-3 rounded-[18px] border border-[#0D2E1E]/10 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="font-medium">+200 Fórmulas exclusivas</span>
              </div>
            </div>

            {/* 4. CTA Button & Micro-text */}
            <div className="flex flex-col items-center lg:items-start gap-2.5">
              <button
                id="hero-cta-btn"
                onClick={onCtaClick}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs sm:text-sm md:text-base rounded-full shadow-lg shadow-[#D4AF37]/25 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer uppercase tracking-wider group"
              >
                <span>QUERO APRENDER A FAZER MEUS INCENSOS</span>
                <span className="text-[#0A120E] group-hover:translate-x-1 transition-transform">➔</span>
              </button>

              {/* 5. Micro-texto */}
              <div className="flex items-center justify-center lg:justify-start gap-2.5 text-[10px] sm:text-xs text-[#476B55] uppercase tracking-widest font-medium pt-1">
                <span>Acesso Imediato</span>
                <span className="text-[#D4AF37]">•</span>
                <span>Garantia de 7 Dias</span>
                <span className="text-[#D4AF37]">•</span>
                <span>100% Online</span>
              </div>
            </div>

            {/* Student Social Proof Bar */}
            <div className="mt-8 pt-6 border-t border-[#0D2E1E]/10 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-2.5 overflow-hidden items-center">
                <img
                  src={ugcCamila}
                  alt="Aluna Camila"
                  referrerPolicy="no-referrer"
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover border border-[#D4AF37]/50 shadow-xs"
                />
                <img
                  src={ugcMarcos}
                  alt="Aluno Marcos"
                  referrerPolicy="no-referrer"
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover border border-[#D4AF37]/50 shadow-xs"
                />
                <img
                  src={ugcFernanda}
                  alt="Aluna Fernanda"
                  referrerPolicy="no-referrer"
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover border border-[#D4AF37]/50 shadow-xs"
                />
                <div className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-gradient-to-br from-[#D4AF37] to-[#B88E28] text-[#0A120E] flex items-center justify-center text-[11px] font-extrabold border border-[#D4AF37]/50 shadow-xs">
                  +4k
                </div>
              </div>
              <div className="text-left text-xs text-[#244B36]">
                <div className="flex items-center gap-1 text-[#E5A91E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#E5A91E]" />
                  ))}
                  <span className="text-xs font-bold text-[#0D2E1E] ml-1">4.9/5</span>
                </div>
                <p className="text-[11px] text-[#476B55]">Mais de <strong className="text-[#0D2E1E]">4.850 alquimistas botânicos</strong> formados</p>
              </div>
            </div>

          </div>

          {/* Visual Showcase Column */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="relative mx-auto max-w-lg">
              
              {/* Decorative Frame */}
              <div className="relative rounded-[28px] bg-white p-4 sm:p-7 border border-[#D4AF37]/30 shadow-xl">
                
                {/* Visual Header Inside Card */}
                <div className="flex items-center justify-between pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-[#0D2E1E]/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5B83B]" />
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0D2E1E] ml-1 sm:ml-2">Alquimia Botânica</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] px-2.5 sm:px-3 py-1 rounded-full bg-[#EBF5EE] text-[#0D2E1E] font-bold border border-[#D4AF37]/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#B8860B]" />
                    Guia Prático + Acervo
                  </span>
                </div>

                {/* Hero Product Mockup Card */}
                <div className="bg-gradient-to-br from-[#0D2E1E] to-[#14422B] rounded-[20px] sm:rounded-[22px] p-4 sm:p-6 text-white relative overflow-hidden border border-[#D4AF37]/30 shadow-inner">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-[#D4AF37]/15 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-[#F5CF68] uppercase bg-[#0A2417] px-2.5 py-1 rounded-full border border-[#D4AF37]/40">
                        MÉTODO COMPLETO
                      </span>
                      <span className="flex items-center gap-1 text-[11px] sm:text-xs text-[#34D399] font-medium">
                        <Flame className="w-3.5 h-3.5 fill-[#F5CF68] text-[#F5CF68]" />
                        100% Puro
                      </span>
                    </div>

                    <h3 className="font-serif italic text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 leading-snug">
                      Método Incensos Milenares
                    </h3>
                    <p className="text-xs sm:text-sm text-white/85 mb-4 sm:mb-5 leading-relaxed font-normal">
                      O passo a passo ilustrado para formular massas perfeitas, varetas aromáticas, cones de refluxo e defumadores sagrados na sua casa.
                    </p>

                    {/* Feature tags */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#091D13]/80 backdrop-blur-xs rounded-xl p-2 sm:p-2.5 border border-[#D4AF37]/25">
                        <p className="text-[10px] sm:text-[11px] text-[#F5CF68] font-semibold">Proporção Áurea</p>
                        <p className="text-white/90 text-[11px] sm:text-xs">Aglutinante + Base + Aroma</p>
                      </div>
                      <div className="bg-[#091D13]/80 backdrop-blur-xs rounded-xl p-2 sm:p-2.5 border border-[#D4AF37]/25">
                        <p className="text-[10px] sm:text-[11px] text-[#F5CF68] font-semibold">Biblioteca</p>
                        <p className="text-white/90 text-[11px] sm:text-xs">+200 Fórmulas Testadas</p>
                      </div>
                      <div className="bg-[#091D13]/80 backdrop-blur-xs rounded-xl p-2 sm:p-2.5 border border-[#D4AF37]/25">
                        <p className="text-[10px] sm:text-[11px] text-[#F5CF68] font-semibold">Controle Laboratorial</p>
                        <p className="text-white/90 text-[11px] sm:text-xs">Ficha de Ponto e Queima</p>
                      </div>
                      <div className="bg-[#091D13]/80 backdrop-blur-xs rounded-xl p-2 sm:p-2.5 border border-[#D4AF37]/25">
                        <p className="text-[10px] sm:text-[11px] text-[#F5CF68] font-semibold">Módulo Empreenda</p>
                        <p className="text-white/90 text-[11px] sm:text-xs">Kits, Tags e Precificação</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating pill indicators */}
                <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-2 pt-1 sm:pt-2 text-xs text-[#0D2E1E]">
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="p-1 rounded-full bg-[#EBF5EE] text-[#059669] border border-[#059669]/30">
                      <Leaf className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold">100% Ervas & Resinas</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="p-1 rounded-full bg-[#FFF9E6] text-[#B8860B] border border-[#D4AF37]/40">
                      <Award className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold">Sem Fumaça Tóxica</span>
                  </div>
                </div>

              </div>

              {/* Decorative badges responsive: on mobile */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                <div className="bg-white rounded-[16px] p-2.5 border border-[#D4AF37]/30 shadow-sm flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF9E6] text-[#B8860B] flex items-center justify-center shrink-0 border border-[#D4AF37]/40">
                    <Flame className="w-4 h-4 fill-[#D4AF37]" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-[#0D2E1E]">Queima Perfeita</p>
                    <p className="text-[9px] text-[#476B55]">Sem apagar</p>
                  </div>
                </div>
                <div className="bg-white rounded-[16px] p-2.5 border border-[#D4AF37]/30 shadow-sm flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF5EE] text-[#059669] flex items-center justify-center shrink-0 border border-[#059669]/30">
                    <Sparkles className="w-4 h-4 text-[#B8860B]" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-[#0D2E1E]">100% Artesanal</p>
                    <p className="text-[9px] text-[#476B55]">Na sua cozinha</p>
                  </div>
                </div>
              </div>

              {/* Desktop Decorative floating badge bottom */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-white rounded-[20px] p-4 shadow-xl border border-[#D4AF37]/30 items-center gap-3 max-w-[210px] animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-[#FFF9E6] text-[#B8860B] flex items-center justify-center shrink-0 border border-[#D4AF37]/40">
                  <Flame className="w-5 h-5 fill-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0D2E1E]">Queima Perfeita</p>
                  <p className="text-[10px] text-[#476B55]">Sem fumaça preta e sem apagar</p>
                </div>
              </div>

              {/* Desktop Decorative floating badge top */}
              <div className="hidden sm:flex absolute -top-5 -right-5 bg-white rounded-[20px] p-3.5 shadow-xl border border-[#D4AF37]/30 items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF5EE] text-[#059669] flex items-center justify-center shrink-0 border border-[#059669]/30">
                  <Sparkles className="w-4 h-4 text-[#B8860B]" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-[#0D2E1E]">100% Artesanal</p>
                  <p className="text-[10px] text-[#476B55]">Feito na sua cozinha</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};



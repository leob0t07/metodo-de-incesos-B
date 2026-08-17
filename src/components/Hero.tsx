import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck, Flame, Heart, Gift, ShoppingBag } from 'lucide-react';
import { CHECKOUT_URL } from '../data/landingData';
import { APP_IMAGES } from '../data/images';

const headerImg = APP_IMAGES.headerHero;
const step1Img = APP_IMAGES.step1Ervas;
const step2Img = APP_IMAGES.step2Mistura;
const step3Img = APP_IMAGES.step3Massa;
const step4Img = APP_IMAGES.step4Modelagem;
const step5Img = APP_IMAGES.step5Secagem;
const step6Img = APP_IMAGES.step6Pronto;
const mentorImg = APP_IMAGES.mentoraJuliana;

export const Hero: React.FC = () => {
  return (
    <section id="hero-section" className="pt-6 pb-12 md:pt-10 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Bento Grid Top Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
        
        {/* Main Bento Hero Card (Col 1-7 or Col 1-8) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#EFE7D8] relative overflow-hidden shadow-xs flex flex-col justify-between">
          {/* Subtle Botanical SVG Watermark in Corner */}
          <div className="absolute top-0 right-0 w-40 h-40 opacity-10 translate-x-10 -translate-y-10 pointer-events-none">
            <svg viewBox="0 0 200 200" fill="currentColor" className="text-[#53634D]">
              <path d="M100 0C100 0 120 80 180 100C120 120 100 200 100 200C100 200 80 120 20 100C80 80 100 0 100 0Z" />
            </svg>
          </div>

          <div className="relative z-10">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-[#53634D] text-xs font-bold tracking-[0.2em] uppercase bg-[#EFE7D8]/80 px-3 py-1 rounded-full border border-[#DED4C1]">
                🌿 MÉTODO INCENSOS MILENARES
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#292722] leading-[1.12] tracking-tight mb-4">
              Aprenda a criar seus próprios <span className="italic text-[#A65F43] underline decoration-[#B18A54]/40">incensos naturais</span> em casa.
            </h1>

            {/* Headline Featured Image */}
            <div className="relative rounded-2xl overflow-hidden mb-5 border border-[#EFE7D8] shadow-xs group">
              <img
                src={headerImg}
                alt="Incensos naturais artesanais acesos com fumaça aromática e ervas botânicas"
                className="w-full h-44 sm:h-56 md:h-64 object-cover object-center group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium">
                <span className="bg-[#292722]/80 backdrop-blur-xs px-2.5 py-1 rounded-md border border-white/20 text-[11px]">
                  🌿 100% Livre de Químicas Sintéticas
                </span>
                <span className="hidden sm:inline-block bg-[#53634D]/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px]">
                  Cones, Varetas & Pastilhas
                </span>
              </div>
            </div>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#6D675D] leading-relaxed mb-6 max-w-xl">
              Transforme ervas, resinas e aromas em arte feita por suas próprias mãos — para relaxar, presentear ou gerar renda.
            </p>

            {/* Pricing Box */}
            <div className="flex items-baseline gap-3 mb-6 bg-[#F7F3EC] p-3.5 rounded-2xl border border-[#EFE7D8] w-fit">
              <span className="text-xs text-[#6D675D] uppercase tracking-wider font-semibold">Oferta Especial:</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs text-[#6D675D] line-through">R$ 97,00</span>
                <span className="text-2xl sm:text-3xl font-bold text-[#374438] font-editorial">R$ 19,99</span>
                <span className="text-[10px] bg-[#53634D] text-white font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                  pagamento único
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                id="hero-cta-button"
                href="#pricing-section"
                className="group inline-flex items-center justify-center gap-3 bg-[#A65F43] hover:bg-[#8C4D35] text-white py-4 px-8 rounded-full text-sm sm:text-base font-bold tracking-wide shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                <span>QUERO APRENDER A FAZER INCENSOS</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Microcopy trust items */}
            <div className="flex flex-wrap gap-4 mt-6 text-[11px] text-[#6D675D] font-medium uppercase tracking-widest opacity-85">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#53634D]" />
                Acesso Imediato
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#B18A54]" />
                Acesso Vitalício
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#53634D]" />
                7 Dias Garantia
              </span>
            </div>
          </div>
        </div>

        {/* Right Bento Box: 6-Step Visual Process Matrix */}
        <div className="lg:col-span-5 bg-[#EFE7D8] rounded-3xl p-6 sm:p-7 border border-[#DED4C1] flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#292722]">
                Do ingrediente ao primeiro incenso
              </h3>
              <span className="text-[10px] uppercase font-bold text-[#53634D] bg-white/70 px-2 py-0.5 rounded-md border border-white">
                Guia Visual
              </span>
            </div>

            {/* 6 mini bento tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-white/90 rounded-2xl p-3 border border-white flex flex-col justify-between transition-all hover:bg-white shadow-2xs hover:shadow-xs">
                <span className="text-[11px] font-bold text-[#A65F43] uppercase tracking-wider">01 Ervas</span>
                <div className="aspect-square sm:aspect-4/3 lg:aspect-square w-full min-h-[120px] sm:min-h-[130px] bg-[#374438]/10 rounded-xl mt-2 overflow-hidden relative">
                  <img
                    src={step1Img}
                    alt="Ervas secas e botânica"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="bg-white/90 rounded-2xl p-3 border border-white flex flex-col justify-between transition-all hover:bg-white shadow-2xs hover:shadow-xs">
                <span className="text-[11px] font-bold text-[#A65F43] uppercase tracking-wider">02 Mistura</span>
                <div className="aspect-square sm:aspect-4/3 lg:aspect-square w-full min-h-[120px] sm:min-h-[130px] bg-[#374438]/10 rounded-xl mt-2 overflow-hidden relative">
                  <img
                    src={step2Img}
                    alt="Mistura de resinas"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="bg-white/90 rounded-2xl p-3 border border-white flex flex-col justify-between transition-all hover:bg-white shadow-2xs hover:shadow-xs">
                <span className="text-[11px] font-bold text-[#A65F43] uppercase tracking-wider">03 Massa</span>
                <div className="aspect-square sm:aspect-4/3 lg:aspect-square w-full min-h-[120px] sm:min-h-[130px] bg-[#374438]/10 rounded-xl mt-2 overflow-hidden relative">
                  <img
                    src={step3Img}
                    alt="Ponto da massa aromática"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="bg-white/90 rounded-2xl p-3 border border-white flex flex-col justify-between transition-all hover:bg-white shadow-2xs hover:shadow-xs">
                <span className="text-[11px] font-bold text-[#A65F43] uppercase tracking-wider">04 Modelagem</span>
                <div className="aspect-square sm:aspect-4/3 lg:aspect-square w-full min-h-[120px] sm:min-h-[130px] bg-[#374438]/10 rounded-xl mt-2 overflow-hidden relative">
                  <img
                    src={step4Img}
                    alt="Modelagem de cones e varetas"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="bg-white/90 rounded-2xl p-3 border border-white flex flex-col justify-between transition-all hover:bg-white shadow-2xs hover:shadow-xs">
                <span className="text-[11px] font-bold text-[#A65F43] uppercase tracking-wider">05 Secagem</span>
                <div className="aspect-square sm:aspect-4/3 lg:aspect-square w-full min-h-[120px] sm:min-h-[130px] bg-[#374438]/10 rounded-xl mt-2 overflow-hidden relative">
                  <img
                    src={step5Img}
                    alt="Secagem natural"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="bg-white/90 rounded-2xl p-3 border border-white flex flex-col justify-between transition-all hover:bg-white shadow-2xs hover:shadow-xs">
                <span className="text-[11px] font-bold text-[#A65F43] uppercase tracking-wider">06 Pronto</span>
                <div className="aspect-square sm:aspect-4/3 lg:aspect-square w-full min-h-[120px] sm:min-h-[130px] bg-[#374438]/10 rounded-xl mt-2 overflow-hidden relative">
                  <img
                    src={step6Img}
                    alt="Incenso natural aceso"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs mt-4 text-[#6D675D] italic leading-snug">
            Acompanhe visualmente cada etapa através do nosso guia fotográfico detalhado e descomplicado.
          </p>
        </div>
      </div>

      {/* Bento Bottom Row: 3 Modular Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5 mt-4 lg:mt-5">
        
        {/* Bento 1: 3-Purpose Split (Col 1-5) */}
        <div className="lg:col-span-5 bg-[#DED4C1]/30 rounded-2xl p-4 sm:p-6 border border-[#EFE7D8] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-2 items-center">
          <div className="border-b sm:border-b-0 sm:border-r border-[#DED4C1] pb-2 sm:pb-0 sm:pr-2">
            <div className="flex items-center gap-1 text-[#53634D] text-[10px] font-bold uppercase mb-1">
              <Heart className="w-3 h-3 text-[#53634D]" />
              <span>Hobby</span>
            </div>
            <p className="text-xs text-[#292722] leading-tight">Crie para relaxar e desfrutar aromas puros.</p>
          </div>

          <div className="border-b sm:border-b-0 sm:border-r border-[#DED4C1] pb-2 sm:pb-0 sm:pr-2">
            <div className="flex items-center gap-1 text-[#A65F43] text-[10px] font-bold uppercase mb-1">
              <Gift className="w-3 h-3 text-[#A65F43]" />
              <span>Presente</span>
            </div>
            <p className="text-xs text-[#292722] leading-tight">Faça algo único com suas próprias mãos.</p>
          </div>

          <div>
            <div className="flex items-center gap-1 text-[#76533E] text-[10px] font-bold uppercase mb-1">
              <ShoppingBag className="w-3 h-3 text-[#76533E]" />
              <span>Renda</span>
            </div>
            <p className="text-xs text-[#292722] leading-tight">Transforme seu hobby em um negócio lucrativo.</p>
          </div>
        </div>

        {/* Bento 2: Mentor Snapshot (Col 6-9) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-[#EFE7D8] flex items-center gap-4 shadow-xs">
          <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-[#EFE7D8]">
            <img
              src={mentorImg}
              alt="Juliana Silveira"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-[#292722]">Juliana Silveira</h4>
              <span className="text-[10px] font-bold text-[#53634D] bg-[#53634D]/10 px-2 py-0.2 rounded-full">
                7 ANOS
              </span>
            </div>
            <p className="text-[11px] text-[#6D675D] leading-tight line-clamp-2">
              "Método criado para tornar o processo simples para quem está começando agora."
            </p>
            <p className="text-[10px] font-bold text-[#A65F43] uppercase tracking-wider">
              +3.400 ALUNAS
            </p>
          </div>
        </div>

        {/* Bento 3: 7 Days Guarantee Bento Card (Col 10-12) */}
        <div className="lg:col-span-3 bg-[#A65F43] rounded-2xl p-5 text-white flex flex-col justify-center items-center text-center shadow-xs">
          <div className="w-9 h-9 border-2 border-white/40 rounded-full flex items-center justify-center mb-2 text-base font-bold font-editorial">
            7
          </div>
          <p className="text-xs font-bold leading-tight uppercase tracking-wider mb-1">
            Dias de Garantia Total
          </p>
          <p className="text-[10px] text-white/80 leading-relaxed">
            Risco zero para sua experiência artesanal.
          </p>
        </div>

      </div>
    </section>
  );
};

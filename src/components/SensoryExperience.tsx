import React from 'react';
import { Sparkles, Flower2, Wind, Flame } from 'lucide-react';
import { APP_IMAGES } from '../data/images';

const artisanWorkingImg = APP_IMAGES.artesaTrabalhando;

export const SensoryExperience: React.FC = () => {
  return (
    <section id="sensory-experience-section" className="py-16 md:py-24 bg-[#374438] text-[#EFE7D8] relative overflow-hidden">
      {/* Decorative subtle texture watermark */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#EFE7D8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Emotional & Poetic Text */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B18A54] bg-[#292722]/50 px-3 py-1 rounded-full border border-[#B18A54]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#B18A54]" />
              <span>A EXPERIÊNCIA SENSORIAL</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFFFFF] leading-[1.18] tracking-tight">
              Existe uma diferença entre comprar um incenso e <span className="italic text-[#EFE7D8] font-normal underline decoration-[#B18A54]/50">criar o seu</span>.
            </h2>

            {/* Poetic Progression */}
            <div className="space-y-3 py-2 text-lg sm:text-xl text-[#EFE7D8]/90 font-editorial italic">
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#B18A54] shrink-0" />
                <span>Escolher as ervas secas e resinas puras.</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#B18A54] shrink-0" />
                <span>Sentir os aromas naturais preencherem o ambiente.</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#B18A54] shrink-0" />
                <span>Misturar e encontrar o ponto perfeito da liga botânica.</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#B18A54] shrink-0" />
                <span>Modelar cada cone ou bastão com as próprias mãos.</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#B18A54] shrink-0" />
                <span>Acompanhar a secagem natural.</span>
              </p>
              <p className="flex items-center gap-3 text-white font-semibold not-italic text-lg font-sans pt-1">
                <Flame className="w-5 h-5 text-[#B18A54] shrink-0 animate-pulse" />
                <span>E finalmente acender algo que você mesmo criou.</span>
              </p>
            </div>

            <div className="pt-4 border-t border-[#53634D]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-base text-[#EFE7D8]/80 leading-relaxed font-sans">
                É uma nova habilidade. E pode começar com uma pequena experiência hoje.
              </p>
            </div>
          </div>

          {/* Right: Large Atmospheric Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#53634D]/60 bg-[#292722] aspect-[4/3] sm:aspect-[16/11]">
              <img
                src={artisanWorkingImg}
                alt="Artesã modelando varetas e cones de incensos botânicos naturais em bancada rústica"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/80 via-transparent to-transparent" />

              {/* Floating Pill on image */}
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 bg-[#292722]/90 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-white/15 flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#53634D] flex items-center justify-center text-white shrink-0">
                  <Wind className="w-4 h-4 sm:w-5 sm:h-5 text-[#EFE7D8]" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-bold text-white uppercase tracking-wider">Fumaça Leve & Saudável</p>
                  <p className="text-[10px] sm:text-xs text-[#EFE7D8]/75 leading-tight sm:leading-normal">Livre de carvão mineral, pólvora e essências sintéticas que causam dor de cabeça.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

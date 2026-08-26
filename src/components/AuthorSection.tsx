import React from 'react';
import { Sparkles, Award, Heart, CheckCircle2, Leaf, BookOpen } from 'lucide-react';
import expertPhoto from '../assets/images/juliana_expert_1787687693425.jpg';

export const AuthorSection: React.FC = () => {
  return (
    <section id="autor-section" className="py-16 md:py-24 bg-[#FAFCFA] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-[26px] p-6 sm:p-10 md:p-12 border border-[#0D2E1E]/10 shadow-lg relative overflow-hidden">
          
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            
            {/* Avatar / Photo Representation */}
            <div className="relative shrink-0">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-[24px] bg-gradient-to-br from-[#D4AF37] to-[#14422B] p-1.5 shadow-md relative group">
                <div className="w-full h-full rounded-[20px] bg-[#F4F8F5] border border-[#D4AF37]/30 relative overflow-hidden">
                  <img
                    src={expertPhoto}
                    alt="Juliana Silveira - Pesquisadora Botânica e Fundadora do Método Incensos Milenares"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E1E]/50 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-2.5 -right-2 bg-[#FFF9E6] text-[#B8860B] text-[10px] font-bold px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 shadow-sm flex items-center gap-1.5 uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-[#B8860B]" />
                <span>7+ Anos de Prática</span>
              </div>
            </div>

            {/* Author Copy */}
            <div className="flex-1 text-center md:text-left">
              
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40 inline-block mb-3">
                Autora & Mentora
              </span>

              <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-1">
                Juliana Silveira
              </h2>

              <p className="text-xs font-semibold text-[#059669] uppercase tracking-wider mb-4">
                Pesquisadora Botânica & Fundadora do Método Incensos Milenares
              </p>

              <blockquote className="font-serif italic text-base sm:text-lg text-[#0D2E1E] leading-relaxed mb-4 bg-[#F4F8F5] p-3.5 rounded-[18px] border-l-3 border-[#D4AF37]">
                “Há 7 anos dedicada ao estudo dos incensos botânicos e à preservação da medicina aromática natural.”
              </blockquote>

              <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed mb-5 font-normal">
                Minha missão é devolver a pureza e a autonomia para as pessoas criarem seus próprios perfumes sagrados, resgatando a alquimia ancestral com o fogo e as plantas como instrumentos de cura e paz interior.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#0D2E1E]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                  <span>Método testado em mais de 1.200 lotes reais</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                  <span>Resgate de manuscritos botânicos e ancestrais</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};


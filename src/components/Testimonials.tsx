import React from 'react';
import { Star, CheckCircle, Quote, Users, Award, HeartHandshake } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FAF8F3] text-[#0D1F14] border-y-4 border-[#D4A62E] relative overflow-hidden">
      
      {/* Decorative background watermark */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(212,166,46,0.1),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="inline-block border border-[#D4A62E] px-3.5 py-1 mb-4 w-fit bg-[#0D1F14] text-[#D4A62E] shadow-sm">
            <span className="text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase">
              Resultados Reais de Alquimistas
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#0D1F14] leading-tight mb-4">
            Histórias de quem já transformou ervas em{' '}
            <span className="text-[#B88D22]">incensos de alta queima</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#0D1F14]/75 max-w-2xl mx-auto">
            Sem fumaça tóxica, sem dor de cabeça e com a satisfação de criar aromas botânicos puros com as próprias mãos.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A62E]/30 shadow-xl hover:shadow-2xl hover:border-[#D4A62E] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4 text-[#D4A62E]">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4A62E] text-[#D4A62E]" />
                  ))}
                </div>

                {/* Highlight Quote */}
                <h3 className="font-serif text-lg sm:text-xl font-bold uppercase text-[#0D1F14] leading-snug mb-3">
                  "{t.highlightQuote}"
                </h3>

                {/* Full Quote */}
                <p className="text-xs sm:text-sm text-[#0D1F14]/80 leading-relaxed mb-6 font-normal">
                  "{t.fullQuote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-[#0D1F14]/10 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#D4A62E] flex-shrink-0"
                />
                <div>
                  <div className="text-sm font-bold text-[#0D1F14] flex items-center gap-1.5">
                    <span>{t.name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-[#0D1F14]" />
                  </div>
                  <div className="text-[11px] text-[#0D1F14]/60">
                    Aluna Formada · Compra Verificada
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="bg-[#EDE5D3] rounded-xl p-6 sm:p-8 border border-[#D4A62E]/40 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-[#D4A62E]/30">
            
            <div className="flex flex-col items-center justify-center p-2">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-5 h-5 text-[#B88D22]" />
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1F14]">
                  +4.850
                </span>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D1F14]/70">
                Alunos Ativos
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 pt-6 sm:pt-2">
              <div className="flex items-center gap-2 mb-1">
                <HeartHandshake className="w-5 h-5 text-[#B88D22]" />
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1F14]">
                  99,4%
                </span>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D1F14]/70">
                Taxa de Satisfação
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 pt-6 sm:pt-2">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-[#B88D22]" />
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1F14]">
                  4,9 / 5,0
                </span>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D1F14]/70">
                Avaliação Média
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};


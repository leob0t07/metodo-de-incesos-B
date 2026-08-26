import React from 'react';
import { TESTIMONIALS_DATA } from '../data/landingData';
import { Star, CheckCircle, MessageCircle, Heart, Flame, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos-section" className="py-16 md:py-24 bg-[#FFFFFF] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            O que nossos alunos estão criando na prática
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed">
            Veja as mensagens e relatos compartilhados por quem já aplicou o Método Incensos Milenares:
          </p>
        </div>

        {/* 3 Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAFCFA] rounded-[24px] p-6 sm:p-7 border border-[#0D2E1E]/10 shadow-xs hover:shadow-md hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* User Header */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#0D2E1E]/10">
                  <div className="flex items-center gap-3">
                    {item.avatarUrl ? (
                      <img
                        src={item.avatarUrl}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover shadow-xs border border-[#D4AF37]/40 ring-1 ring-[#D4AF37]/20"
                      />
                    ) : (
                      <div className={`w-10 h-10 rounded-full ${item.avatarBg} text-white font-bold text-xs flex items-center justify-center shadow-xs border border-[#D4AF37]/30`}>
                        {item.avatarText}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-xs text-[#0D2E1E]">{item.name}</span>
                        <CheckCircle className="w-3.5 h-3.5 text-[#059669]" />
                      </div>
                      <span className="text-[10px] text-[#476B55]">{item.city}</span>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center text-[#B8860B]">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                </div>

                {/* Highlight Quote Tag */}
                <div className="bg-[#FFF9E6] p-2.5 rounded-[14px] border border-[#D4AF37]/30 mb-4">
                  <span className="text-xs font-serif italic font-bold text-[#B8860B] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#B8860B]" />
                    “{item.highlight}”
                  </span>
                </div>

                {/* Main Text */}
                <div className="bg-white rounded-[18px] p-3.5 border border-[#0D2E1E]/10 shadow-2xs relative mb-4">
                  <p className="text-xs text-[#0D2E1E]/90 leading-relaxed italic">
                    "{item.quote}"
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#0D2E1E]/10 text-[10px] text-[#476B55]">
                    <span>{item.timeAgo}</span>
                    <span className="flex items-center gap-1 text-[#059669] font-semibold">
                      ✓✓ Aluna Verificada
                    </span>
                  </div>
                </div>
              </div>

              {/* Tag for product made */}
              <div className="pt-2 flex items-center justify-between text-[10px] text-[#476B55] border-t border-[#0D2E1E]/10">
                <span className="font-medium text-[#0D2E1E]">Produziu: <span className="text-[#B8860B] font-semibold">{item.imageTag}</span></span>
                <span className="text-xs">🌿</span>
              </div>

            </div>
          ))}
        </div>

        {/* Aggregate Stats */}
        <div className="mt-12 bg-[#FAFCFA] rounded-[22px] p-4 sm:p-6 border border-[#0D2E1E]/10 flex flex-wrap items-center justify-around gap-4 text-center max-w-4xl mx-auto shadow-xs">
          <div>
            <p className="text-2xl font-serif italic font-bold text-[#0D2E1E]">+4.850</p>
            <p className="text-[11px] text-[#476B55]">Alunos Ativos</p>
          </div>
          <div className="w-px h-8 bg-[#0D2E1E]/10 hidden sm:block" />
          <div>
            <p className="text-2xl font-serif italic font-bold text-[#B8860B]">99.4%</p>
            <p className="text-[11px] text-[#476B55]">Taxa de Satisfação</p>
          </div>
          <div className="w-px h-8 bg-[#0D2E1E]/10 hidden sm:block" />
          <div>
            <p className="text-2xl font-serif italic font-bold text-[#059669]">4.9 / 5.0</p>
            <p className="text-[11px] text-[#476B55]">Avaliação Média</p>
          </div>
        </div>

      </div>
    </section>
  );
};



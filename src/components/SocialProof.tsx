import React from 'react';
import { TESTIMONIALS_DATA } from '../data/landingData';
import { Star, MessageSquareQuote } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section id="social-proof-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* <!-- SUBSTITUIR POR DEPOIMENTOS REAIS --> */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
          EXPERIÊNCIAS DE QUEM JÁ COMEÇOU
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          Histórias de quem descobriu essa arte.
        </h2>
        <p className="text-base sm:text-lg text-[#6D675D]">
          Pessoas reais que encontraram no método uma forma prazerosa de criar aromas e momentos especiais.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {TESTIMONIALS_DATA.map((t) => (
          <div
            key={t.id}
            id={`testimonial-card-${t.id}`}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-[#6D675D]/15 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  t.type === 'hobby'
                    ? 'bg-[#53634D]/15 text-[#374438]'
                    : t.type === 'presente'
                    ? 'bg-[#A65F43]/15 text-[#8C4D35]'
                    : 'bg-[#B18A54]/15 text-[#76533E]'
                }`}>
                  {t.tag}
                </span>

                <div className="flex items-center gap-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B18A54] text-[#B18A54]" />
                  ))}
                </div>
              </div>

              <p className="text-sm font-semibold text-[#292722] font-editorial text-lg leading-snug">
                {t.highlight}
              </p>

              <p className="text-sm text-[#6D675D] leading-relaxed italic">
                "{t.quote}"
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#6D675D]/10 flex items-center gap-3.5">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-11 h-11 rounded-full object-cover border-2 border-[#EFE7D8]"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-sm font-bold text-[#292722]">{t.name}</h4>
                <p className="text-xs text-[#6D675D]">{t.role} • {t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

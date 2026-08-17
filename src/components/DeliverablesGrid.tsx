import React from 'react';
import { DELIVERABLES_LIST } from '../data/landingData';
import { BookOpen, Sparkles, Leaf, Truck, Gift, Calculator, CheckSquare, TrendingUp } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-5 h-5 text-[#53634D]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#B18A54]" />,
  Leaf: <Leaf className="w-5 h-5 text-[#53634D]" />,
  Truck: <Truck className="w-5 h-5 text-[#374438]" />,
  Gift: <Gift className="w-5 h-5 text-[#A65F43]" />,
  Calculator: <Calculator className="w-5 h-5 text-[#76533E]" />,
  CheckSquare: <CheckSquare className="w-5 h-5 text-[#53634D]" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-[#B18A54]" />
};

export const DeliverablesGrid: React.FC = () => {
  return (
    <section id="deliverables-section" className="py-16 md:py-24 bg-[#EFE7D8]/40 border-y border-[#6D675D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
            PACOTE COMPLETO
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
            Tudo o que você vai receber.
          </h2>
          <p className="text-base sm:text-lg text-[#6D675D]">
            Um ecossistema completo para você aprender com tranquilidade e sem pontas soltas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DELIVERABLES_LIST.map((item) => (
            <div
              key={item.id}
              id={`deliverable-card-${item.id}`}
              className="bg-white rounded-2xl p-6 border border-[#6D675D]/15 hover:border-[#53634D]/50 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#A65F43] bg-[#A65F43]/10 px-2 py-0.5 rounded-md">
                    {item.number}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#F7F3EC] flex items-center justify-center">
                    {iconMap[item.iconName]}
                  </div>
                </div>

                <h3 className="font-editorial text-lg font-bold text-[#292722] leading-tight">
                  {item.title}
                </h3>

                <p className="text-xs text-[#6D675D] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#6D675D]/10 text-[11px] font-semibold text-[#53634D]">
                ✓ {item.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

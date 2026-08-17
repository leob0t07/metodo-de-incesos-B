import React, { useState } from 'react';
import { FORMULA_CATEGORIES, FORMULA_ITEMS } from '../data/landingData';
import { Sparkles, Flower2, Leaf, Flame, Wind } from 'lucide-react';

export const FormulasShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');

  const filteredFormulas = selectedCategory === 'TODAS'
    ? FORMULA_ITEMS
    : FORMULA_ITEMS.filter(f => f.category === selectedCategory);

  return (
    <section id="formulas-section" className="py-16 md:py-24 bg-[#FBF8F3] border-y border-[#6D675D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B18A54] bg-[#B18A54]/10 px-3 py-1 rounded-full">
            BIBLIOTECA COMPLETA
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
            Mais de 200 fórmulas e combinações para experimentar.
          </h2>
          <p className="text-base sm:text-lg text-[#6D675D]">
            Você não fica preso a uma única receita. Explore diferentes aromas, ingredientes botânicos e propostas para o seu dia a dia.
          </p>
        </div>

        {/* Category Pills Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-5xl mx-auto">
          {FORMULA_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#53634D] text-white shadow-sm scale-105'
                    : 'bg-white text-[#6D675D] border border-[#6D675D]/20 hover:border-[#53634D]/40 hover:text-[#292722]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Dynamic Formula Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFormulas.map((item) => (
            <div
              key={item.id}
              id={`formula-card-${item.id}`}
              className="bg-white rounded-2xl p-5 border border-[#6D675D]/15 hover:border-[#53634D]/40 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#EFE7D8] text-[#53634D] px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  <span className="text-[11px] text-[#6D675D] flex items-center gap-1">
                    <Flame className="w-3 h-3 text-[#A65F43]" />
                    {item.format}
                  </span>
                </div>

                <h3 className="font-editorial text-lg font-bold text-[#292722] leading-snug">
                  {item.name}
                </h3>

                <p className="text-xs text-[#6D675D] leading-relaxed italic">
                  "{item.intention}"
                </p>

                {/* Ingredients Pills */}
                <div className="pt-2 border-t border-[#6D675D]/10 space-y-1.5">
                  <span className="text-[11px] font-semibold text-[#292722] block">Ingredientes principais:</span>
                  <div className="flex flex-wrap gap-1">
                    {item.herbs.map((h, i) => (
                      <span key={i} className="text-[10px] bg-[#F7F3EC] text-[#53634D] font-medium px-2 py-0.5 rounded-md border border-[#53634D]/10">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Aroma note footer */}
              <div className="mt-4 pt-3 border-t border-[#6D675D]/10 flex items-center justify-between text-[11px] text-[#292722]">
                <span className="text-[#6D675D]">Nota olfativa:</span>
                <strong className="text-[#A65F43] font-medium">{item.aromaNote}</strong>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-10 text-center">
          <p className="text-xs text-[#6D675D] max-w-xl mx-auto italic">
            * Todas as formulações utilizam folhas desidratadas, especiarias culinárias e resinas puras, sem aromas sintéticos ou aditivos químicos.
          </p>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Sparkles, Flame, Circle, Trees, Flower2, PackageCheck } from 'lucide-react';
import { APP_IMAGES } from '../data/images';

export const WhatYouLearn: React.FC = () => {
  const items = [
    {
      id: 'w1',
      title: 'Preparação dos ingredientes',
      desc: 'Seleção, secagem e proporções ideais de pós botânicos e resinas.',
      icon: <Sparkles className="w-5 h-5 text-[#53634D]" />,
      image: APP_IMAGES.artesaTrabalhando,
      badge: 'Fundamentos'
    },
    {
      id: 'w2',
      title: 'Produção de bastões',
      desc: 'Técnica de enrolamento firme para bastões tradicionais de longa duração.',
      icon: <Flame className="w-5 h-5 text-[#A65F43]" />,
      image: APP_IMAGES.step1Ervas,
      badge: 'Bastões Defumadores'
    },
    {
      id: 'w3',
      title: 'Produção de cones',
      desc: 'Moldagem de cones simples e cones para incensários cascata com fumaça reversa.',
      icon: <Circle className="w-5 h-5 text-[#B18A54]" />,
      image: APP_IMAGES.step4Modelagem,
      badge: 'Cones & Cascatas'
    },
    {
      id: 'w4',
      title: 'Modelagem artesanal',
      desc: 'Formas geométricas, varetas rústicas e texturas feitas à mão.',
      icon: <Trees className="w-5 h-5 text-[#53634D]" />,
      image: APP_IMAGES.step3Massa,
      badge: 'Acabamento Fino'
    },
    {
      id: 'w5',
      title: 'Combinação de aromas',
      desc: 'Como equilibrar notas de topo, meio e base para perfumes envolventes.',
      icon: <Flower2 className="w-5 h-5 text-[#A65F43]" />,
      image: APP_IMAGES.step2Mistura,
      badge: 'Harmonização'
    },
    {
      id: 'w6',
      title: 'Armazenamento & apresentação',
      desc: 'Como guardar para preservar o perfume e criar embalagens afetivas.',
      icon: <PackageCheck className="w-5 h-5 text-[#374438]" />,
      image: APP_IMAGES.step5Secagem,
      badge: 'Durabilidade'
    }
  ];

  return (
    <section id="what-you-learn-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
          CONTEÚDO DO MÉTODO
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          O que você vai aprender na prática.
        </h2>
        <p className="text-base sm:text-lg text-[#6D675D]">
          Um aprendizado visual, direto ao ponto e sem enrolação teórica desnecessária.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            id={`learn-card-${item.id}`}
            className="group bg-white rounded-2xl overflow-hidden border border-[#6D675D]/15 hover:border-[#53634D]/50 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE7D8]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/50 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[#292722] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                {item.badge}
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EFE7D8]/80 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#292722]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-[#6D675D] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

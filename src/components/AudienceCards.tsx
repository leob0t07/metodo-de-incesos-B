import React from 'react';
import { Heart, Gift, TrendingUp, Sparkles, Check } from 'lucide-react';

export const AudienceCards: React.FC = () => {
  return (
    <section id="audience-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
          FEITO PARA TODOS OS PROPÓSITOS
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          Você pode começar por qualquer motivo.
        </h2>
        <p className="text-base sm:text-lg text-[#6D675D]">
          Uma habilidade relaxante que se adapta ao seu momento e aos seus objetivos.
        </p>
      </div>

      {/* 3 Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {/* Card 1: Para Você (Primary / Hobby) */}
        <div
          id="audience-card-personal"
          className="group relative bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D8] hover:border-[#DED4C1] shadow-2xs transition-all duration-200 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#53634D]/10 text-[#53634D] flex items-center justify-center mb-4 transition-transform group-hover:scale-105 border border-[#53634D]/20">
              <Heart className="w-6 h-6" />
            </div>

            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-[#53634D]/10 text-[#374438] uppercase tracking-widest">
              Hobby & Bem-Estar
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#292722] leading-tight">
              🌿 PARA VOCÊ
            </h3>

            <p className="text-[#6D675D] text-sm sm:text-base leading-relaxed">
              Crie seus próprios aromas e transforme esse aprendizado em um hobby prazeroso e relaxante para o seu dia a dia.
            </p>

            <ul className="space-y-2 pt-2 text-xs sm:text-sm text-[#292722]/85">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#53634D] shrink-0" />
                <span>Perfume sua casa com ingredientes 100% naturais</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#53634D] shrink-0" />
                <span>Prática terapêutica para desacelerar a mente</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#53634D] shrink-0" />
                <span>Crie rituais aromáticos personalizados</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-[#EFE7D8] text-xs font-semibold text-[#53634D] flex items-center justify-between">
            <span>Sua nova paixão artesanal</span>
            <Sparkles className="w-4 h-4 text-[#B18A54]" />
          </div>
        </div>

        {/* Card 2: Para Presentear */}
        <div
          id="audience-card-gift"
          className="group relative bg-[#EFE7D8]/60 rounded-3xl p-6 sm:p-8 border border-[#DED4C1] hover:border-[#B18A54]/40 shadow-2xs transition-all duration-200 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#A65F43]/10 text-[#A65F43] flex items-center justify-center mb-4 transition-transform group-hover:scale-105 border border-[#A65F43]/20">
              <Gift className="w-6 h-6" />
            </div>

            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-[#A65F43]/15 text-[#8C4D35] uppercase tracking-widest">
              Afeto & Exclusividade
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#292722] leading-tight">
              🎁 PARA PRESENTEAR
            </h3>

            <p className="text-[#6D675D] text-sm sm:text-base leading-relaxed">
              Faça algo artesanal, autêntico e cheio de significado para pessoas que você gosta.
            </p>

            <ul className="space-y-2 pt-2 text-xs sm:text-sm text-[#292722]/85">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#A65F43] shrink-0" />
                <span>Presentes inesquecíveis feitos por você</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#A65F43] shrink-0" />
                <span>Embalagens rústicas encantadoras com papel kraft</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#A65F43] shrink-0" />
                <span>Lembrancinhas com aromas afetivos exclusivos</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-[#DED4C1] text-xs font-semibold text-[#A65F43] flex items-center justify-between">
            <span>Carinho moldado à mão</span>
            <Sparkles className="w-4 h-4 text-[#B18A54]" />
          </div>
        </div>

        {/* Card 3: Para Vender */}
        <div
          id="audience-card-sell"
          className="group relative bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D8] hover:border-[#DED4C1] shadow-2xs transition-all duration-200 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B18A54]/10 text-[#B18A54] flex items-center justify-center mb-4 transition-transform group-hover:scale-105 border border-[#B18A54]/20">
              <TrendingUp className="w-6 h-6" />
            </div>

            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-[#B18A54]/15 text-[#76533E] uppercase tracking-widest">
              Segunda Oportunidade
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#292722] leading-tight">
              💰 PARA VENDER
            </h3>

            <p className="text-[#6D675D] text-sm sm:text-base leading-relaxed">
              Se quiser ir além do hobby, aprenda também como organizar sua produção e começar a vender para conhecidos e redes.
            </p>

            <ul className="space-y-2 pt-2 text-xs sm:text-sm text-[#292722]/85">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B18A54] shrink-0" />
                <span>Tabela de custos e precificação simplificada</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B18A54] shrink-0" />
                <span>Modelos de kits temáticos de alta procura</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B18A54] shrink-0" />
                <span>Fornecedores com matéria-prima em atacado</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-[#EFE7D8] text-xs font-semibold text-[#76533E] flex items-center justify-between">
            <span>Renda opcional no seu ritmo</span>
            <Sparkles className="w-4 h-4 text-[#B18A54]" />
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowRight, Calculator, Truck, Package, ShoppingBag, CalendarCheck, Sparkles } from 'lucide-react';

export const IncomeOpportunity: React.FC = () => {
  const steps = [
    { title: 'INCENSOS', desc: 'Produção artesanal em casa', badge: '01' },
    { title: 'KITS', desc: 'Combinações temáticas', badge: '02' },
    { title: 'EMBALAGEM', desc: 'Apresentação com afeto', badge: '03' },
    { title: 'PRIMEIRA VENDA', desc: 'Para amigos e redes', badge: '04' },
  ];

  const tools = [
    {
      title: 'Precificação Inteligente',
      desc: 'Saiba o custo em centavos por incenso e defina seu lucro sem medo de cobrar.',
      icon: <Calculator className="w-5 h-5 text-[#53634D]" />
    },
    {
      title: 'Fornecedores com Desconto',
      desc: 'Compre ervas puras e resinas direto no atacado com baixo investimento.',
      icon: <Truck className="w-5 h-5 text-[#374438]" />
    },
    {
      title: 'Embalagens Criativas',
      desc: 'Idéias de papéis kraft, saquinhos de algodão e tags botânicas de alto valor percebido.',
      icon: <Package className="w-5 h-5 text-[#A65F43]" />
    },
    {
      title: 'Checklist de Primeira Venda',
      desc: 'Como tirar boas fotos e anunciar para seus contatos próximos de maneira natural.',
      icon: <ShoppingBag className="w-5 h-5 text-[#B18A54]" />
    },
    {
      title: 'Organização da Produção',
      desc: 'Rotina simples para produzir pequenas fornadas sem bagunçar a sua cozinha.',
      icon: <CalendarCheck className="w-5 h-5 text-[#76533E]" />
    }
  ];

  return (
    <section id="income-opportunity-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#B18A54] bg-[#B18A54]/10 px-3 py-1 rounded-full">
          OPORTUNIDADE COMPLEMENTAR
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          E se esse hobby se transformar em uma pequena renda extra?
        </h2>
        <p className="text-base sm:text-lg text-[#6D675D]">
          O método também inclui ferramentas completas para quem quiser transformar a produção artesanal em uma fonte de renda sem complicação.
        </p>
      </div>

      {/* Visual Journey Progression */}
      <div className="bg-white rounded-2xl p-5 sm:p-8 border border-[#6D675D]/15 shadow-sm mb-12 max-w-5xl mx-auto">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#53634D] text-center mb-6">
          O CAMINHO DA SUA PRIMEIRA PRODUÇÃO COMERCIAL:
        </h3>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative">
          {steps.map((s, idx) => (
            <div key={idx} className="bg-[#F7F3EC] rounded-xl p-3.5 sm:p-4 text-center border border-[#6D675D]/10 relative flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#53634D] bg-white px-2 py-0.5 rounded-full shadow-2xs inline-block mb-2">
                  ETAPA {s.badge}
                </span>
                <h4 className="font-editorial text-base sm:text-lg font-bold text-[#292722] tracking-wide break-words leading-tight">
                  {s.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[#6D675D] mt-1.5 leading-snug">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5 Renda Extra Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {tools.map((t, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 border border-[#6D675D]/15 hover:border-[#53634D]/40 transition-all duration-300 shadow-xs hover:shadow-md flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F7F3EC] flex items-center justify-center shrink-0 border border-[#6D675D]/10">
              {t.icon}
            </div>
            <div>
              <h4 className="font-editorial text-lg font-bold text-[#292722]">
                {t.title}
              </h4>
              <p className="text-xs text-[#6D675D] mt-1 leading-relaxed">
                {t.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

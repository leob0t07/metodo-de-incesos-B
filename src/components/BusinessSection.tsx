import React from 'react';
import { DollarSign, Tag, Package, TrendingUp, Sparkles, Check, ArrowRight, Heart } from 'lucide-react';

export const BusinessSection: React.FC = () => {
  const pillars = [
    {
      title: 'Estruturação de Kits',
      badge: 'Apresentação Nobre',
      icon: Package,
      desc: 'Como criar combos irresistíveis: Kit Rituais da Manhã (Foco & Alecrim), Kit Sono Sagrado (Lavanda & Camomila) e Caixas de Presente com tags rústicas de papel kraft.',
      benefit: 'Aumente o valor percebido sem encarecer o custo'
    },
    {
      title: 'Precificação Simples',
      badge: 'Margem de 300% a 500%',
      icon: DollarSign,
      desc: 'A planilha prática para calcular o custo de cada grama de resina e vareta (que custa centavos) e vender caixas por R$ 35,00 a R$ 65,00 com lucro real no bolso.',
      benefit: 'Retorno financeiro logo no primeiro lote'
    },
    {
      title: 'Tags Elegantes & Embalagens',
      badge: 'Visual Minimalista',
      icon: Tag,
      desc: 'Modelos prontos de etiquetas com nomes poéticos, propriedades energéticas e instruções de queima segura que transformam um simples incenso em um artigo de luxo.',
      benefit: 'Identidade visual pronta para usar'
    },
    {
      title: 'Primeira Oferta Sem Medo',
      badge: 'Vendas Orgânicas',
      icon: TrendingUp,
      desc: 'Roteiros de mensagens carinhosas para enviar no WhatsApp para amigos, terapeutas, estúdios de yoga e pequenos comércios locais que compram mensalmente.',
      benefit: 'Como vender sem parecer insistente ou chato'
    }
  ];

  return (
    <section id="negocio-section" className="py-16 md:py-24 bg-[#FFFFFF] relative border-b border-[#0D2E1E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-[#0D2E1E] leading-tight mb-4">
            E se você decidir ir além do hobby?
          </h2>
          <p className="font-serif italic text-xl sm:text-2xl text-[#B8860B] mb-4">
            “Comece pelo prazer. Se quiser, transforme em renda.”
          </p>
          <p className="text-xs sm:text-sm md:text-base text-[#476B55] leading-relaxed max-w-2xl mx-auto">
            O mercado de bem-estar e produtos naturais está em constante expansão. Quem experimenta incensos verdadeiramente naturais nunca mais volta para os químicos industriais.
          </p>
        </div>

        {/* 4 Business Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-[#FAFCFA] rounded-[24px] p-6 sm:p-8 border border-[#0D2E1E]/10 shadow-xs hover:shadow-md hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-[18px] bg-[#EBF5EE] text-[#059669] flex items-center justify-center border border-[#059669]/20 shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif italic text-2xl font-bold text-[#0D2E1E] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#476B55] leading-relaxed mb-6 font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0D2E1E]/10 bg-[#F4F8F5] -mx-6 -mb-6 p-4 rounded-b-[24px]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0D2E1E]">
                    <Check className="w-4 h-4 text-[#059669] shrink-0" />
                    <span>{item.benefit}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Profit Simulation Box */}
        <div className="bg-gradient-to-br from-[#0D2E1E] to-[#14422B] rounded-[26px] p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-[#D4AF37]/40">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5CF68] uppercase bg-[#091D13] px-3 py-1 rounded-full border border-[#D4AF37]/40 inline-block mb-3">
                EXEMPLO REAL DE MARGEM
              </span>
              <h3 className="font-serif italic text-2xl sm:text-3xl font-bold mb-3 leading-snug text-white">
                Custo de R$ 3,80 por caixa ➔ Vendida por R$ 35,00 a R$ 45,00
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                Com apenas 10 caixinhas vendidas por semana para amigos, terapeutas e vizinhos, você pode gerar uma renda extra recorrente de mais de R$ 1.400,00 por mês trabalhando algumas horas no fim de semana.
              </p>
            </div>

            <div className="bg-[#091D13]/85 backdrop-blur-xs rounded-[22px] p-6 border border-[#D4AF37]/35 text-center shrink-0 w-full lg:w-auto shadow-md">
              <p className="text-[10px] text-[#F5CF68] font-bold uppercase tracking-wider mb-1">Incluso no Pacote Completo</p>
              <p className="text-2xl font-serif italic font-bold text-white mb-3">Kit Empreenda com Incensos</p>
              <a
                href="#oferta-section"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs sm:text-sm rounded-full shadow-md transition-all cursor-pointer uppercase tracking-wider"
              >
                <span>Garantir Meu Acesso Completo</span>
                <span>➔</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};



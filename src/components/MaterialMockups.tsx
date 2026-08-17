import React, { useState } from 'react';
import { BookOpen, Sparkles, FileText, CheckCircle2, ChevronRight, Eye } from 'lucide-react';
import { APP_IMAGES } from '../data/images';

const headerImg = APP_IMAGES.headerHero;
const step1Img = APP_IMAGES.step1Ervas;
const step3Img = APP_IMAGES.step3Massa;
const giftImg = APP_IMAGES.caixaPresente;
const checklistImg = APP_IMAGES.checklistBancada;

export const MaterialMockups: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const materials = [
    {
      id: 'm1',
      title: 'Ebook & Apostila Principal',
      type: 'Guia Completo Digital (PDF)',
      tag: 'Material Central',
      description: 'Diagramação editorial limpa com fotos reais de cada passo, medidas exatas e tempos de secagem.',
      previewText: 'Capítulo 03: O ponto exato da massa de alfazema com resina de breu',
      badge: 'Visual & Didático',
      image: headerImg,
      highlights: ['85 páginas ilustradas', 'Medidas em gramas e colheres', 'Compatível com celular e tablet']
    },
    {
      id: 'm2',
      title: 'Fichas de Receitas (+200 Fórmulas)',
      type: 'Catálogo de Combinações',
      tag: 'Biblioteca de Aromas',
      description: 'Fichas práticas para você imprimir ou consultar direto na bancada enquanto prepara seus incensos.',
      previewText: 'Ficha #42: Bastão Defumador de Sálvia e Casca de Laranja Doce',
      badge: 'Fácil Consulta',
      image: step1Img,
      highlights: ['Classificadas por intenção', 'Notas de queima suave', 'Dicas de substituição de ervas']
    },
    {
      id: 'm3',
      title: 'Guia de Ingredientes & Resinas',
      type: 'Dicionário Botânico Prático',
      tag: 'Guia da Matéria-Prima',
      description: 'Conheça o comportamento das resinas (olíbano, mirra, breu) e os tipos de ligas botânicas naturais.',
      previewText: 'Diferença entre goma xantana, goma arábica e pó de makko na consistência',
      badge: '100% Botânico',
      image: step3Img,
      highlights: ['Ervas fáceis de achar', 'Resinas aromáticas puras', 'Como desidratar em casa']
    },
    {
      id: 'm4',
      title: 'Tabela de Precificação & Custos',
      type: 'Calculadora Prática (Opcional)',
      tag: 'Ferramenta de Apoio',
      description: 'Planilha simples e automatizada para você calcular o custo por unidade (centavos por cone) e definir seu preço de venda.',
      previewText: 'Exemplo: Custo de 1 cone = R$ 0,38 | Preço sugerido do kit com 10 = R$ 25,00',
      badge: 'Pronto para usar',
      image: giftImg,
      highlights: ['Sem fórmulas complicadas', 'Cálculo de margem de lucro', 'Ideias de precificação de kits']
    },
    {
      id: 'm5',
      title: 'Lista de Fornecedores Verificados',
      type: 'Diretório de Compras',
      tag: 'Economia Garantida',
      description: 'Links diretos e contatos de fornecedores de ervas a granel, resinas, varetas e embalagens no Brasil.',
      previewText: 'Fornecedores com envio para todo o Brasil e compras a partir de pequenas quantidades',
      badge: 'Atualizado',
      image: checklistImg,
      highlights: ['Preços justos de atacado', 'Fornecedores de confiança', 'Embalagens sustentáveis']
    }
  ];

  const current = materials[activeTab];

  return (
    <section id="mockups-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full">
          CONTEÚDO VISUAL & EDITORIAL
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#292722] tracking-tight">
          Olha o que você recebe.
        </h2>
        <p className="text-base sm:text-lg text-[#6D675D]">
          Materiais diagramados com cuidado estético, prontos para ler no celular, computador ou imprimir.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {materials.map((mat, idx) => (
          <button
            key={mat.id}
            onClick={() => setActiveTab(idx)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === idx
                ? 'bg-[#374438] text-white shadow-md'
                : 'bg-white text-[#6D675D] border border-[#6D675D]/20 hover:border-[#53634D]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{mat.title}</span>
          </button>
        ))}
      </div>

      {/* Realistic Book/Guide Presentation Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#6D675D]/20 shadow-xl max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Realistic Mockup Preview Box */}
          <div className="md:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#EFE7D8] bg-[#292722] aspect-[4/3] group">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/90 via-[#292722]/40 to-transparent" />
              
              {/* Top Tag */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-[#292722] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                {current.tag}
              </div>

              {/* Bottom simulated page content */}
              <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 p-2.5 sm:p-3 bg-white/95 rounded-xl border border-white/20 shadow-sm text-left">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-[#53634D] mb-0.5 sm:mb-1">
                  <span className="uppercase tracking-wider">{current.type}</span>
                  <span className="text-[#A65F43]">{current.badge}</span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#292722] font-serif italic line-clamp-2">
                  "{current.previewText}"
                </p>
              </div>
            </div>
          </div>

          {/* Right: Deliverable Details */}
          <div className="md:col-span-6 space-y-5 text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A65F43] bg-[#A65F43]/10 px-2.5 py-0.5 rounded-full">
                {current.type}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#292722] mt-2">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-[#6D675D] mt-2 leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#6D675D]/15">
              <h4 className="text-xs font-bold text-[#292722] uppercase tracking-wider">
                Destaques do Material:
              </h4>
              {current.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-[#292722]">
                  <CheckCircle2 className="w-4 h-4 text-[#53634D] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#53634D] bg-[#EFE7D8] px-3 py-1.5 rounded-lg border border-[#53634D]/20">
                <Sparkles className="w-3.5 h-3.5 text-[#B18A54]" />
                <span>Formato digital para leitura imediata em qualquer aparelho</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

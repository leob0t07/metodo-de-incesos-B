import React, { useState } from 'react';
import { X, BookOpen, Sparkles, Flame, CheckCircle, ArrowRight, ShieldCheck, Layers, Droplet, Scale, Bookmark } from 'lucide-react';

interface GuidePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockAll: () => void;
}

export const GuidePreviewModal: React.FC<GuidePreviewModalProps> = ({
  isOpen,
  onClose,
  onUnlockAll
}) => {
  const [activeTab, setActiveTab] = useState<'formula' | 'passos' | 'segredos'>('formula');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Container styling as an ancient Botanical Alchemy Book / Field Guide */}
      <div className="relative w-full max-w-2xl bg-[#09150E] border-2 border-[#D4A62E] rounded-xl sm:rounded-2xl md:rounded-3xl shadow-[0_0_80px_rgba(212,166,46,0.3)] text-[#FAF8F3] overflow-hidden my-auto h-[95dvh] sm:h-auto max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] flex flex-col">
        
        {/* Top Book Header (Fixed) */}
        <div className="relative bg-gradient-to-r from-[#07110B] via-[#0F2618] to-[#07110B] p-3 sm:p-4 md:p-5 border-b border-[#D4A62E]/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 pr-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#D4A62E]/20 border border-[#D4A62E] flex items-center justify-center text-[#D4A62E] shrink-0 shadow-inner">
              <BookOpen className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#D4A62E] bg-black/60 px-1.5 sm:px-2 py-0.5 rounded border border-[#D4A62E]/30 shrink-0">
                  Prévia do Guia
                </span>
                <span className="text-[9px] sm:text-[10px] text-white/50 truncate">
                  Pág. 14 • Acervo Botânico
                </span>
              </div>
              <h3 className="font-serif text-xs sm:text-base md:text-lg font-bold text-white tracking-wide mt-0.5 truncate">
                Método Incensos Milenares
              </h3>
            </div>
          </div>

          {/* Close button (44px touch area) */}
          <button
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 text-[#D4A62E] hover:bg-[#D4A62E] hover:text-[#0D1F14] transition-all cursor-pointer border border-[#D4A62E]/40 shrink-0 flex items-center justify-center"
            aria-label="Fechar prévia"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Navigation Tabs - Simulating Chapter Bookmarks (Fixed) */}
        <div className="bg-[#050C07] px-2 sm:px-4 py-2 border-b border-[#D4A62E]/20 grid grid-cols-3 gap-1 sm:gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('formula')}
            className={`py-2 px-1 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer text-center ${
              activeTab === 'formula'
                ? 'bg-[#153420] text-[#D4A62E] border border-[#D4A62E] shadow-sm'
                : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Scale className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 hidden xs:inline-block" />
            <span className="truncate">1. Proporções</span>
          </button>

          <button
            onClick={() => setActiveTab('passos')}
            className={`py-2 px-1 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer text-center ${
              activeTab === 'passos'
                ? 'bg-[#153420] text-[#D4A62E] border border-[#D4A62E] shadow-sm'
                : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 hidden xs:inline-block" />
            <span className="truncate">2. Como Fazer</span>
          </button>

          <button
            onClick={() => setActiveTab('segredos')}
            className={`py-2 px-1 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer text-center ${
              activeTab === 'segredos'
                ? 'bg-[#153420] text-[#D4A62E] border border-[#D4A62E] shadow-sm'
                : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 hidden xs:inline-block" />
            <span className="truncate">3. Segredos</span>
          </button>
        </div>

        {/* Book Page Content (Scrollable with touch momentum, flex-1 min-h-0 prevents outer container clipping) */}
        <div className="p-3 sm:p-5 md:p-6 overflow-y-auto space-y-3.5 sm:space-y-4 flex-1 min-h-0 bg-[#09150E]/95 overscroll-contain">
          
          {/* Sample Recipe Header Banner */}
          <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-r from-[#122A1B] via-[#0E2014] to-[#122A1B] border border-[#D4A62E]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-md">
            <div>
              <div className="flex items-center gap-1.5 text-[#D4A62E] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                <Bookmark className="w-3 h-3 fill-[#D4A62E] shrink-0" />
                Fórmula Demonstrativa #01 (Cones)
              </div>
              <h4 className="font-serif text-sm sm:text-lg md:text-xl font-bold text-white mt-0.5 leading-snug">
                Cone de Lavanda Francesa & Olíbano Sagrado
              </h4>
              <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-tight">
                Propriedades: Purificação energética, alívio do estresse e queima suave.
              </p>
            </div>
            <div className="bg-black/60 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-[#D4A62E]/30 text-left sm:text-center shrink-0 self-start sm:self-auto flex sm:flex-col items-center gap-2 sm:gap-0">
              <span className="text-[9px] sm:text-[10px] text-white/50 uppercase">Rendimento:</span>
              <span className="text-xs font-bold text-[#D4A62E]">12 a 15 Cones</span>
            </div>
          </div>

          {/* TAB 1: PROPORÇÕES E PESAGEM EXATA */}
          {activeTab === 'formula' && (
            <div className="space-y-3 animate-fade-in">
              <div className="bg-white/5 p-3 sm:p-4 rounded-xl border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D4A62E]">
                    Tríade Perfeita (50g de Massa Base)
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-white/50">Balança de Precisão</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                  {/* Pillar 1 */}
                  <div className="p-2.5 sm:p-3 rounded-lg bg-black/50 border border-[#D4A62E]/20 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-white/70 font-bold uppercase">1. Base Queimadora</span>
                        <span className="text-xs font-black text-[#D4A62E] bg-[#D4A62E]/10 px-1.5 py-0.5 rounded">40%</span>
                      </div>
                      <div className="text-sm font-bold text-white mt-1">20,0 gramas</div>
                      <p className="text-[11px] text-white/75 mt-1 leading-tight">
                        Pó de madeira nobre pura (Canela de Velho ou Salgueiro micro-moído).
                      </p>
                    </div>
                    <div className="text-[10px] text-[#D4A62E] font-semibold mt-2 pt-1.5 border-t border-white/10">
                      Função: Brasa contínua e estável
                    </div>
                  </div>

                  {/* Pillar 2 */}
                  <div className="p-2.5 sm:p-3 rounded-lg bg-black/50 border border-[#D4A62E]/20 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-white/70 font-bold uppercase">2. Aromáticos / Ervas</span>
                        <span className="text-xs font-black text-[#D4A62E] bg-[#D4A62E]/10 px-1.5 py-0.5 rounded">45%</span>
                      </div>
                      <div className="text-sm font-bold text-white mt-1">22,5 gramas</div>
                      <p className="text-[11px] text-white/75 mt-1 leading-tight">
                        15g Flores de Lavanda em pó fino + 7,5g Resina de Olíbano moída.
                      </p>
                    </div>
                    <div className="text-[10px] text-[#D4A62E] font-semibold mt-2 pt-1.5 border-t border-white/10">
                      Função: Aroma puro sem fumaça tóxica
                    </div>
                  </div>

                  {/* Pillar 3 */}
                  <div className="p-2.5 sm:p-3 rounded-lg bg-black/50 border border-[#D4A62E]/20 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-white/70 font-bold uppercase">3. Aglutinante Natural</span>
                        <span className="text-xs font-black text-[#D4A62E] bg-[#D4A62E]/10 px-1.5 py-0.5 rounded">15%</span>
                      </div>
                      <div className="text-sm font-bold text-white mt-1">7,5 gramas</div>
                      <p className="text-[11px] text-white/75 mt-1 leading-tight">
                        Goma natural de Makko Botânico ou Tragacanto Pura.
                      </p>
                    </div>
                    <div className="text-[10px] text-[#D4A62E] font-semibold mt-2 pt-1.5 border-t border-white/10">
                      Função: Dar liga sem rachar na secagem
                    </div>
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-[#0E2014] border border-[#D4A62E]/30 text-[11px] sm:text-xs flex items-start sm:items-center gap-2 text-white/90 leading-tight">
                  <Droplet className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4A62E] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    <strong>Líquido de Ativação:</strong> 18 a 22ml de hidrolato de lavanda ou água morna, vertidos em fios lentos até dar ponto de massinha.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MODO DE PREPARO */}
          {activeTab === 'passos' && (
            <div className="space-y-2.5 animate-fade-in text-xs sm:text-sm">
              <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4A62E] text-[#0D1F14] font-black text-[11px] sm:text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs sm:text-sm">Moagem e Peneiramento Fino</h5>
                    <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-relaxed">
                      Passe as ervas e madeiras em peneira malha 60 a 80 mesh. Partículas grossas criam bolsas de ar que fazem o incenso apagar no meio da queima.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3 pt-2.5 border-t border-white/10">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4A62E] text-[#0D1F14] font-black text-[11px] sm:text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs sm:text-sm">A 'Sova de Ouro'</h5>
                    <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-relaxed">
                      Misture todos os pós secos por 3 minutos antes de adicionar a água. Verta o líquido aos poucos até atingir textura maleável que não gruda nas mãos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3 pt-2.5 border-t border-white/10">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4A62E] text-[#0D1F14] font-black text-[11px] sm:text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs sm:text-sm">Modelagem em Cone ou Vareta</h5>
                    <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-relaxed">
                      Modele a base plana nas palmas. Para efeito cascata (backflow), faça o orifício central inferior com um palito de 2mm até 80% da altura do cone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SEGREDOS DA CURA */}
          {activeTab === 'segredos' && (
            <div className="space-y-2.5 animate-fade-in text-xs sm:text-sm">
              <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[#D4A62E] font-bold uppercase tracking-wider text-xs">
                  <Flame className="w-3.5 h-3.5" /> Regras Proibidas na Secagem
                </div>
                <ul className="space-y-2 text-[11px] sm:text-xs text-white/80">
                  <li className="flex items-start gap-2">
                    <span className="text-[#D4A62E] font-bold shrink-0">✕</span>
                    <span><strong>Nunca seque ao sol direto:</strong> a evaporação rápida contrai a casca externa e racha o núcleo do incenso.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D4A62E] font-bold shrink-0">✕</span>
                    <span><strong>Não use forno ou secador:</strong> o calor excessivo destrói as propriedades terapêuticas e os óleos voláteis.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D4A62E] font-bold shrink-0">✓</span>
                    <span><strong>Cura Perfeita:</strong> 48 a 72 horas em local arejado e sombreado, virando a cada 12 horas.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Teaser of the rest of the book / Collection */}
          <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-b from-[#112618] to-[#07130B] border-2 border-[#D4A62E]/40 text-center relative overflow-hidden">
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D4A62E]/20 text-[#D4A62E] text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-1.5 border border-[#D4A62E]/30">
              <Sparkles className="w-3 h-3" />
              Esta é 1 de mais de 50 Fórmulas do Guia
            </div>

            <h4 className="font-serif text-xs sm:text-base md:text-lg font-bold text-white uppercase tracking-tight mb-1">
              Crie Qualquer Incenso Que Desejar
            </h4>

            <p className="text-[10px] sm:text-xs text-white/75 max-w-lg mx-auto mb-2.5 leading-relaxed">
              No método completo você recebe o catálogo com mais de <strong>50 receitas testadas</strong> e a <strong>Matriz Universal de Proporções</strong> para criar incensos autorais com qualquer planta.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-left mb-3 text-[9px] sm:text-[11px] text-white/80">
              <div className="p-1.5 sm:p-2 rounded bg-black/40 border border-white/10 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-[#D4A62E] shrink-0" />
                <span className="truncate">+50 Fórmulas</span>
              </div>
              <div className="p-1.5 sm:p-2 rounded bg-black/40 border border-white/10 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-[#D4A62E] shrink-0" />
                <span className="truncate">Anti-Erros</span>
              </div>
              <div className="p-1.5 sm:p-2 rounded bg-black/40 border border-white/10 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-[#D4A62E] shrink-0" />
                <span className="truncate">Cascata & Cones</span>
              </div>
              <div className="p-1.5 sm:p-2 rounded bg-black/40 border border-white/10 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-[#D4A62E] shrink-0" />
                <span className="truncate">Kit Empreenda</span>
              </div>
            </div>

            {/* Direct CTA that closes modal and scrolls to pricing */}
            <button
              onClick={() => {
                onClose();
                onUnlockAll();
              }}
              className="w-full py-3 sm:py-3.5 px-4 sm:px-6 bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black text-xs sm:text-sm uppercase tracking-widest rounded-lg transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 cursor-pointer group text-center"
            >
              <span>Ver Planos & Acessar Todas as Receitas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            </button>

            <div className="mt-2 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] text-white/50">
              <ShieldCheck className="w-3 h-3 text-[#D4A62E]" /> Acesso Imediato • 7 Dias de Garantia Incondicional
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

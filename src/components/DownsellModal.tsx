import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface DownsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAcceptUpgrade: () => void;
  onDeclineUpgrade: () => void;
}

export const DownsellModal: React.FC<DownsellModalProps> = ({
  isOpen,
  onClose,
  onAcceptUpgrade,
  onDeclineUpgrade
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-md bg-[#121c15] border-2 border-[#D4A62E] rounded-xl sm:rounded-2xl p-4 sm:p-7 shadow-[0_0_80px_rgba(0,0,0,0.9)] text-[#FAF8F3] my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 rounded-full bg-black/50 text-[#D4A62E] hover:bg-[#D4A62E] hover:text-[#0D1F14] transition-colors cursor-pointer border border-[#D4A62E]/30"
          aria-label="Fechar"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Heading */}
        <div className="pr-6">
          <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#D4A62E] bg-black/40 px-2 py-0.5 rounded border border-[#D4A62E]/30 inline-block mb-1.5">
            Oferta Especial Única
          </span>
          <h4 className="font-serif text-lg sm:text-2xl uppercase text-[#D4A62E] mb-2 font-bold tracking-tight leading-tight">
            Espera! Antes de continuar...
          </h4>
        </div>

        {/* Main Body Copy */}
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4 sm:mb-5">
          Por apenas <strong className="text-[#D4A62E]">R$ 5 a mais</strong>, leve o pacote <strong className="text-white font-bold">Completo</strong> com a Biblioteca de +50 Fórmulas, o Guia de Ponto & Solução de Erros e o Kit Empreenda com Incensos.
        </p>

        {/* Value Display Box */}
        <div className="p-3 sm:p-4 rounded-lg bg-black/50 border border-[#D4A62E]/40 mb-4 sm:mb-6 text-center">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="text-xs sm:text-sm text-white/40 line-through">
              R$ 27,99
            </span>
            <span className="text-xs text-[#D4A62E] font-bold">→</span>
            <span className="font-serif text-xl sm:text-3xl font-bold text-[#D4A62E]">
              R$ 22,99
            </span>
          </div>
          <div className="mt-1 text-[9px] sm:text-[10px] text-white/70 uppercase tracking-wider font-semibold">
            ⚡ Condição exclusiva para esta etapa
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {/* Accept Upgrade Button */}
          <button
            onClick={onAcceptUpgrade}
            className="w-full bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] text-xs font-black py-3 sm:py-3.5 px-4 uppercase rounded-lg tracking-wider transition-colors cursor-pointer shadow-lg text-center"
          >
            Sim, Upgrade por R$ 22,99
          </button>

          {/* Decline Button */}
          <button
            onClick={onDeclineUpgrade}
            className="w-full border border-white/20 hover:border-white/40 text-[10px] sm:text-[11px] font-medium py-2.5 sm:py-3 px-3 uppercase rounded-lg text-white/70 hover:text-white transition-colors cursor-pointer text-center"
          >
            Não, continuar com o Essencial (R$ 19,99)
          </button>
        </div>

        {/* Footer Guarantee */}
        <div className="mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/10 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] text-white/60">
          <ShieldCheck className="w-3 h-3 text-[#D4A62E] shrink-0" />
          <span>Garantia incondicional de 7 dias mantida</span>
        </div>

      </div>
    </div>
  );
};


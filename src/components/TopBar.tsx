import React from 'react';
import { ShieldCheck, Zap } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-black/50 border-b border-[#D4A62E]/30 text-[#FAF8F3] text-[10px] sm:text-xs py-2 px-4 tracking-[0.2em] font-medium uppercase backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-1 text-center">
        <span className="inline-flex items-center gap-1.5 text-[#D4A62E]">
          <span className="text-base leading-none">🌿</span>
          <strong className="font-semibold text-white tracking-widest">MÉTODO INCENSOS MILENARES</strong>
        </span>
        <span className="text-[#D4A62E]/40 hidden sm:inline">·</span>
        <span className="inline-flex items-center gap-1 text-white/90">
          <span className="text-[#D4A62E] font-bold">✓</span>
          <span>Acesso Imediato</span>
        </span>
        <span className="text-[#D4A62E]/40 hidden sm:inline">·</span>
        <span className="inline-flex items-center gap-1 text-white/90">
          <ShieldCheck className="w-3 h-3 text-[#D4A62E]" />
          <span>7 Dias de Garantia</span>
        </span>
      </div>
    </div>
  );
};


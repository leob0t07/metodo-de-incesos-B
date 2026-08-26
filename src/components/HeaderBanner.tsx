import React from 'react';
import { ShieldCheck, Sparkles, Clock } from 'lucide-react';

export const HeaderBanner: React.FC = () => {
  return (
    <header className="bg-[#0D2E1E] text-[#FAFCFA] border-b border-[#D4AF37]/30 py-2.5 px-4 sticky top-0 z-40 backdrop-blur-md shadow-xs">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#F5CF68] flex items-center gap-1.5">
            <span>🌿</span>
            <span className="font-bold tracking-wider uppercase">MÉTODO INCENSOS MILENARES</span>
          </span>
          <span className="hidden sm:inline-block text-xs font-normal text-[#FAFCFA]/80">
            • Alquimia Prática na sua Cozinha
          </span>
        </div>
        
        <div className="flex items-center gap-3 text-xs text-[#FAFCFA]/80 font-medium">
          <span className="flex items-center gap-1 text-[11px] text-[#FAFCFA]/90">
            <Clock className="w-3.5 h-3.5 text-[#F5CF68]" />
            Acesso Imediato
          </span>
          <span className="text-[#F5CF68]/60">•</span>
          <span className="flex items-center gap-1 text-[11px] text-[#FAFCFA]/90">
            <ShieldCheck className="w-3.5 h-3.5 text-[#34D399]" />
            7 Dias de Garantia
          </span>
        </div>
      </div>
    </header>
  );
};



import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#08130C] text-white/60 py-12 px-4 sm:px-6 border-t border-[#D4A62E]/20 text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-6">
        
        {/* Brand mark */}
        <div className="flex items-center gap-2">
          <span className="text-[#D4A62E] text-xl">🌿</span>
          <span className="font-serif text-base sm:text-lg font-bold text-white tracking-wider uppercase">
            Método Incensos Milenares
          </span>
        </div>

        {/* Subtitle tag */}
        <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D4A62E] font-bold">
          Alquimia Botânica 100% Pura
        </div>

        {/* Copyright */}
        <div className="text-[11px] text-white/50">
          © 2026 Método Incensos Milenares. Todos os direitos reservados.
        </div>

        {/* Legal Disclaimer */}
        <div className="max-w-2xl text-[11px] text-white/40 leading-relaxed border-t border-white/10 pt-6">
          <p>
            <strong>Aviso legal:</strong> os resultados podem variar de pessoa para pessoa. As informações deste método são de caráter educacional.
          </p>
        </div>

      </div>
    </footer>
  );
};


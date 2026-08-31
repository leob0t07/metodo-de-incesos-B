import React from 'react';

export const TrustBadges: React.FC = () => {
  return (
    <section className="bg-[#FAF8F3] text-[#0D1F14] py-6 px-6 sm:px-12 border-t-4 border-[#D4A62E] shadow-xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col text-center md:text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60 mb-1">
            Alquimia Sem Segredos
          </span>
          <h4 className="font-serif text-lg sm:text-xl font-bold uppercase italic leading-none text-[#0D1F14]">
            O problema não é você, é a proporção exata.
          </h4>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-5 sm:gap-8 text-[11px] font-black uppercase tracking-widest text-[#0D1F14]">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#D4A62E] font-bold">🌿</span> 100% Ervas & Resinas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#D4A62E] font-bold">🛡</span> Sem Fumaça Tóxica
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#D4A62E] font-bold">🔥</span> Queima Perfeita
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#D4A62E] font-bold">✨</span> 100% Artesanal
          </span>
        </div>
      </div>
    </section>
  );
};


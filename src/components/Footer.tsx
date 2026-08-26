import React from 'react';
import { ShieldCheck, Lock, Sparkles, Heart } from 'lucide-react';

interface FooterProps {
  onCtaClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onCtaClick }) => {
  return (
    <footer className="bg-[#091D13] text-[#F4F8F5] py-12 border-t border-[#D4AF37]/30 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/10 text-center md:text-left">
          
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="text-xl">🌿</span>
              <span className="font-serif italic text-xl font-bold text-white tracking-wide">
                Método Incensos Milenares
              </span>
            </div>
            <p className="text-xs text-white/70 max-w-sm font-normal">
              Alquimia Botânica 100% Pura. Transforme resinas, ervas e madeiras em incensos medicinais na sua cozinha.
            </p>
          </div>

          {/* Quick links & CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-white/80 text-xs font-medium">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a href="#hero-section" className="hover:text-[#F5CF68] transition-colors">Início</a>
              <a href="#intencao-section" className="hover:text-[#F5CF68] transition-colors">Objetivos</a>
              <a href="#metodo-section" className="hover:text-[#F5CF68] transition-colors">O Método</a>
              <a href="#formulas-section" className="hover:text-[#F5CF68] transition-colors">+200 Fórmulas</a>
              <a href="#depoimentos-section" className="hover:text-[#F5CF68] transition-colors">Depoimentos</a>
              <a href="#oferta-section" className="hover:text-[#F5CF68] transition-colors">Pacotes & Preços</a>
              <a href="#faq-section" className="hover:text-[#F5CF68] transition-colors">Dúvidas</a>
            </div>
            
            <a
              id="footer-cta-btn"
              href="https://pay.cakto.com.br/34rnsrh_1046784"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] text-[#0A120E] font-bold text-xs shadow-md hover:shadow-lg transition-all uppercase tracking-wider cursor-pointer hover:scale-105 active:scale-95 inline-block text-center"
            >
              Quero Aprender ➔
            </a>
          </div>

        </div>

        {/* Security badges & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-white/60 text-[11px]">
          <p>
            © {new Date().getFullYear()} Método Incensos Milenares. Todos os direitos reservados.
          </p>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-[#F5CF68]" />
              Ambiente Seguro 256-bit SSL
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
              Garantia 7 Dias
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 text-[10px] text-center text-white/50 leading-relaxed max-w-3xl mx-auto">
          Aviso Legal: Os resultados podem variar de pessoa para pessoa. As orientações deste método são de caráter educacional e prático para o feitio de incensos artesanais aromáticos e de defumação natural.
        </div>

      </div>
    </footer>
  );
};



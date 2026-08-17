import React from 'react';
import { Sparkles, Shield, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer-section" className="bg-[#292722] text-[#EFE7D8]/80 pt-12 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#374438]">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B18A54]" />
              <span className="font-editorial text-xl font-bold text-white tracking-wide">
                MÉTODO INCENSOS MILENARES
              </span>
            </div>
            <p className="text-xs text-[#EFE7D8]/60">
              Aprenda a arte ancestral de criar incensos naturais em casa.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#EFE7D8]/70">
            <span className="hover:text-white transition-colors cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Políticas de Privacidade</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#B18A54]" />
              contato@incensosmilenares.com.br
            </span>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 text-[11px] text-[#EFE7D8]/50 text-center space-y-2 leading-relaxed max-w-4xl mx-auto">
          <p>
            Este produto não substitui orientações médicas ou tratamentos de saúde. Os incensos são formulados para fins aromáticos, ambientação, relaxamento e práticas artesanais de bem-estar.
          </p>
          <p>
            © {new Date().getFullYear()} Método Incensos Milenares. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

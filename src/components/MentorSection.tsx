import React from 'react';
import { Sparkles, Users, Award, BookHeart } from 'lucide-react';
import { APP_IMAGES } from '../data/images';

const mentorImg = APP_IMAGES.mentoraJuliana;

export const MentorSection: React.FC = () => {
  return (
    <section id="mentor-section" className="py-16 md:py-24 bg-[#EFE7D8]/40 border-y border-[#EFE7D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#EFE7D8] shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Mentor Photo */}
            <div className="md:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-sm border border-[#EFE7D8] aspect-[4/5]">
                <img
                  src={mentorImg}
                  alt="Juliana Silveira - Especialista em Incensos Botânicos"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292722]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#EFE7D8] bg-[#292722]/80 px-2 py-0.5 rounded">
                    Criadora do Método
                  </span>
                  <p className="font-editorial text-2xl font-bold mt-1">Juliana Silveira</p>
                </div>
              </div>
            </div>

            {/* Mentor Bio */}
            <div className="md:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#53634D] bg-[#53634D]/10 px-3 py-1 rounded-full border border-[#53634D]/15">
                <BookHeart className="w-3.5 h-3.5 text-[#53634D]" />
                <span>QUEM SERÁ SUA GUIA</span>
              </div>

              <div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#292722]">
                  Juliana Silveira
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#A65F43] mt-1 tracking-wide">
                  Especialista em Aromaterapia e Incensos Botânicos
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#6D675D] leading-relaxed">
                Há 7 anos estudando e trabalhando com a arte dos incensos naturais e a combinação de ervas e elementos aromáticos puros.
              </p>

              <p className="text-sm sm:text-base text-[#6D675D] leading-relaxed">
                Um método criado para tornar o processo simples, visual e prático para quem está começando agora do zero, sem precisar de ferramentas caras ou conhecimentos prévios.
              </p>

              {/* Stats badges in Bento style */}
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#EFE7D8]">
                <div className="flex items-center gap-3 p-3 bg-[#F7F3EC] rounded-2xl border border-[#EFE7D8]">
                  <div className="w-10 h-10 rounded-xl bg-[#53634D]/15 text-[#53634D] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-base sm:text-lg font-bold text-[#292722] block leading-tight">+3.400</strong>
                    <span className="text-[11px] text-[#6D675D]">Alunas e aprendizes</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#F7F3EC] rounded-2xl border border-[#EFE7D8]">
                  <div className="w-10 h-10 rounded-xl bg-[#B18A54]/15 text-[#B18A54] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-base sm:text-lg font-bold text-[#292722] block leading-tight">7 Anos</strong>
                    <span className="text-[11px] text-[#6D675D]">De prática botânica</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

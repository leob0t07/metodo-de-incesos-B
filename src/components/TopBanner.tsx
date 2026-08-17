import React, { useState, useEffect } from 'react';
import { Sparkles, Clock } from 'lucide-react';

export const TopBanner: React.FC = () => {
  // 10 minute countdown timer that persists smoothly across the session
  const [timeLeft, setTimeLeft] = useState<number>(597); // 09:57

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 599));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div id="top-announcement-bar" className="bg-[#374438] text-[#F7F3EC] text-xs py-2 px-4 sm:px-6 sticky top-0 z-50 border-b border-[#53634D]/40 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs font-semibold tracking-wider">
        <div className="flex items-center gap-2">
          <span className="text-[#B18A54]">🌿</span>
          <span className="uppercase tracking-widest text-[#F7F3EC]">OFERTA ESPECIAL DE LANÇAMENTO</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[#EFE7D8]/90">
            <Clock className="w-3.5 h-3.5 text-[#B18A54]" />
            <span className="uppercase text-[11px] tracking-wider">ACABARÁ EM:</span>
            <span id="timer" className="font-mono font-bold text-white bg-[#292722]/50 px-2 py-0.5 rounded border border-[#53634D]/40">
              {formattedTime}
            </span>
          </div>

          <span className="bg-[#B18A54] text-[#292722] text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wide">
            POR APENAS R$ 19,99
          </span>
        </div>
      </div>
    </div>
  );
};

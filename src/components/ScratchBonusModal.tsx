import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Sparkles, Gift, X, CheckCircle2, ArrowRight, Clock, Award, Flame, Wand2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { trackCustomEvent } from '../utils/pixel';

export const ScratchBonusModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScratched, setIsScratched] = useState<boolean>(false);
  const [scratchPercent, setScratchPercent] = useState<number>(0);
  const [minimized, setMinimized] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(14 * 60 + 59); // 15 min countdown

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  // Trigger automatically after 5 seconds on first visit
  useEffect(() => {
    const hasClaimed = sessionStorage.getItem('incenso_scratch_claimed');
    if (hasClaimed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Timer countdown
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Setup High-DPI Scratch Canvas with elegant golden foil
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Set high resolution buffer
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    // Rich metallic gold gradient
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#C2985B');
    gradient.addColorStop(0.25, '#E5C478');
    gradient.addColorStop(0.5, '#F5DC93');
    gradient.addColorStop(0.75, '#D4A860');
    gradient.addColorStop(1, '#A66E3A');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    // Fine organic gold shimmer texture
    for (let i = 0; i < 350; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.35)' : 'rgba(110, 60, 20, 0.18)';
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 2.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner dashed luxury frame
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.setLineDash([]);

    // Central Icon & Text Badge
    const centerX = w / 2;
    const centerY = h / 2;

    // Text instructions
    ctx.fillStyle = '#292722';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ RASPE COM O DEDO AQUI ✨', centerX, centerY - 10);

    ctx.fillStyle = '#4A3B2C';
    ctx.font = '500 12px sans-serif';
    ctx.fillText('Descubra seus 3 Bônus Gratuitos', centerX, centerY + 12);
  }, []);

  useEffect(() => {
    if (isOpen && !isScratched) {
      const timer = setTimeout(() => {
        initCanvas();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isScratched, initCanvas]);

  // Smooth scratch interpolation between touch/mouse points
  const scratchLine = (x1: number, y1: number, x2: number, y2: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const distance = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.floor(distance / 4));

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,1)';

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = (x1 + (x2 - x1) * t) * dpr;
      const y = (y1 + (y2 - y1) * t) * dpr;
      ctx.beginPath();
      ctx.arc(x, y, 28 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparent = 0;
      const sampleStep = 32; // Fast sampling
      const totalSampled = pixels.length / sampleStep;

      for (let i = 3; i < pixels.length; i += sampleStep) {
        if (pixels[i] < 128) {
          transparent++;
        }
      }

      const percent = Math.min(100, Math.round((transparent / totalSampled) * 100));
      setScratchPercent(percent);

      if (percent >= 30) {
        revealAll();
      }
    } catch {
      // fallback
    }
  };

  const revealAll = () => {
    setIsScratched(true);
    setScratchPercent(100);
    sessionStorage.setItem('incenso_scratch_claimed', 'true');
    trackCustomEvent('ScratchBonusRevealed', { bonuses_count: 3 });

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#A65F43', '#53634D', '#F7F3EC'],
      });
    } catch {
      // ignore
    }
  };

  // Pointer events for unified mouse & touch
  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      if (e.touches.length === 0) return null;
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const handlePointerDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    const pt = getCoordinates(e);
    if (pt) {
      lastPointRef.current = pt;
      scratchLine(pt.x, pt.y, pt.x, pt.y);
      checkProgress();
    }
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = getCoordinates(e);
    if (pt && lastPointRef.current) {
      scratchLine(lastPointRef.current.x, lastPointRef.current.y, pt.x, pt.y);
      lastPointRef.current = pt;
      checkProgress();
    }
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleClaim = () => {
    setIsOpen(false);
    sessionStorage.setItem('incenso_scratch_claimed', 'true');
    trackCustomEvent('ScratchBonusClaimed', { action: 'scroll_to_pricing' });
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setMinimized(true);
  };

  return (
    <>
      {/* Floating Re-Open Pill when minimized */}
      {minimized && (
        <button
          id="scratch-floating-reopen"
          onClick={() => {
            setMinimized(false);
            setIsOpen(true);
          }}
          className="fixed bottom-20 right-3.5 z-40 bg-[#374438] hover:bg-[#292722] text-white py-2 px-3.5 rounded-full shadow-xl flex items-center gap-2 border border-[#B18A54]/50 transition-all hover:scale-105 active:scale-95 cursor-pointer text-xs font-semibold"
        >
          <Gift className="w-4 h-4 text-[#E5C478]" />
          <span>Bônus Liberados</span>
        </button>
      )}

      {/* Main Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div
            id="scratch-modal-box"
            className="relative w-full max-w-md bg-[#FAF7F2] rounded-2xl sm:rounded-3xl border border-[#DED4C1] shadow-2xl overflow-hidden my-auto text-left"
          >
            {/* Close Button */}
            <button
              id="scratch-modal-close"
              onClick={handleClose}
              className="absolute top-2.5 right-2.5 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-white text-[#292722] flex items-center justify-center shadow-xs transition-transform hover:scale-110 cursor-pointer border border-[#EFE7D8]"
              title="Fechar"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Modal Header */}
            <div className="bg-[#374438] text-white pt-4 pb-3.5 px-4 sm:px-6 text-center relative">
              <div className="inline-flex items-center gap-1 bg-[#B18A54]/25 border border-[#B18A54]/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#F5DC93] uppercase tracking-wider mb-1.5">
                <Sparkles className="w-3 h-3 text-[#F5DC93]" />
                <span>Presente de Boas-Vindas</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">
                Raspadinha <span className="text-[#F5DC93] italic">Premiada</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-[#EFE7D8]/80 mt-0.5 max-w-xs mx-auto leading-snug">
                Passe o dedo na raspadinha para desbloquear seus 3 presentes especiais.
              </p>
            </div>

            {/* Scratch Ticket Container */}
            <div className="p-3.5 sm:p-5 space-y-3">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-[#DED4C1] bg-white shadow-xs min-h-[175px] sm:min-h-[190px]">
                
                {/* 1. Underlying Revealed Prize Layer */}
                <div className="p-3 sm:p-4 bg-gradient-to-b from-[#FFFDF9] to-[#F7F3EC] space-y-2 sm:space-y-2.5">
                  <div className="flex items-center justify-between border-b border-[#DED4C1]/60 pb-1.5">
                    <span className="text-[11px] font-bold text-[#53634D] uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#B18A54]" />
                      3 Bônus Liberados
                    </span>
                    <span className="text-[10px] font-bold text-[#A65F43] bg-[#A65F43]/10 px-2 py-0.5 rounded-full">
                      100% Grátis Hoje
                    </span>
                  </div>

                  {/* 3 Compact Bonus Cards */}
                  <div className="space-y-1.5 text-xs text-[#292722]">
                    <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-[#EFE7D8]">
                      <span className="w-5 h-5 rounded-md bg-[#53634D]/15 text-[#53634D] flex items-center justify-center shrink-0 font-bold text-[10px]">
                        1
                      </span>
                      <span className="font-medium text-[11px] sm:text-xs text-[#292722] truncate">
                        Guia dos Rituais Aromáticos & 30 Fórmulas
                      </span>
                    </div>

                    <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-[#EFE7D8]">
                      <span className="w-5 h-5 rounded-md bg-[#A65F43]/15 text-[#A65F43] flex items-center justify-center shrink-0 font-bold text-[10px]">
                        2
                      </span>
                      <span className="font-medium text-[11px] sm:text-xs text-[#292722] truncate">
                        Manual de Embalagens & Presentes Afetivos
                      </span>
                    </div>

                    <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-[#EFE7D8]">
                      <span className="w-5 h-5 rounded-md bg-[#B18A54]/15 text-[#76533E] flex items-center justify-center shrink-0 font-bold text-[10px]">
                        3
                      </span>
                      <span className="font-medium text-[11px] sm:text-xs text-[#292722] truncate">
                        Checklist de Bancada & Utensílios de Casa
                      </span>
                    </div>
                  </div>

                  {/* Price Banner */}
                  <div className="bg-[#374438] text-white px-3 py-2 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[9px] sm:text-[10px] text-[#EFE7D8]/75 block uppercase leading-none">Acesso Vitalício:</span>
                      <span className="font-editorial text-base sm:text-lg font-bold text-[#F5DC93]">R$ 19,99</span>
                    </div>
                    <span className="text-[10px] bg-[#B18A54] text-[#292722] font-bold px-2 py-0.5 rounded">
                      Incluso Hoje
                    </span>
                  </div>
                </div>

                {/* 2. Top Scratch Canvas */}
                {!isScratched && (
                  <canvas
                    ref={canvasRef}
                    onMouseDown={handlePointerDown}
                    onMouseMove={handlePointerMove}
                    onMouseUp={handlePointerUp}
                    onMouseLeave={handlePointerUp}
                    onTouchStart={handlePointerDown}
                    onTouchMove={handlePointerMove}
                    onTouchEnd={handlePointerUp}
                    className="absolute inset-0 w-full h-full cursor-crosshair touch-none select-none z-20 transition-opacity duration-300"
                  />
                )}
              </div>

              {/* Action Buttons & Status */}
              {!isScratched ? (
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <span className="text-[11px] text-[#6D675D] font-medium">
                    Raspado: <strong className="text-[#A65F43]">{scratchPercent}%</strong>
                  </span>
                  <button
                    id="scratch-reveal-button"
                    onClick={revealAll}
                    className="text-[11px] sm:text-xs text-[#A65F43] hover:text-[#8C4D35] font-bold flex items-center gap-1 cursor-pointer py-1"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>Raspar com 1 clique</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2 pt-0.5">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#A65F43] font-bold">
                    <Clock className="w-3.5 h-3.5 animate-pulse" />
                    <span>Oferta especial expira em: {formatTime(timeLeft)}</span>
                  </div>

                  <button
                    id="scratch-claim-button"
                    onClick={handleClaim}
                    className="w-full bg-[#A65F43] hover:bg-[#8C4D35] text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-wide shadow-md hover:shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>RESGATAR MEUS 3 BÔNUS AGORA</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="text-[10px] text-center text-[#6D675D] flex items-center justify-center gap-2 pt-0.5">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#53634D]" /> 7 Dias de Garantia
                </span>
                <span>•</span>
                <span>Acesso Imediato</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

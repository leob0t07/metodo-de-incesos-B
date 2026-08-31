import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, QrCode, CreditCard, Lock, Copy, Check, ArrowRight } from 'lucide-react';
import { PlanType } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: {
    id: PlanType;
    name: string;
    price: string;
    originalPrice?: string;
    badge?: string;
  } | null;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  selectedPlan
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');

  if (!isOpen || !selectedPlan) return null;

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00020126580014br.gov.bcb.pix0136metodo-incensos-milenares@alquimia.botanica5204000053039865802BR5925METODO INCENSOS MILENARES6009SAO PAULO62070503***6304E8A2');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFinishPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#0D1F14] border-2 border-[#D4A62E] rounded-xl sm:rounded-2xl p-4 sm:p-7 shadow-[0_0_60px_rgba(212,166,46,0.35)] text-[#FAF8F3] my-auto max-h-[calc(100dvh-1rem)] overflow-y-auto overscroll-contain">
        
        {/* Close Button */}
        <button
          onClick={() => {
            setStep('form');
            onClose();
          }}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full bg-black/50 text-[#D4A62E] hover:bg-[#D4A62E] hover:text-[#0D1F14] transition-colors cursor-pointer border border-[#D4A62E]/30 z-10"
          aria-label="Fechar"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {step === 'form' ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-1.5 pr-8">
              <span className="px-2 py-0.5 rounded bg-black/40 border border-[#D4A62E]/40 text-[#D4A62E] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                Checkout Seguro
              </span>
              <span className="text-[11px] sm:text-xs text-white/60 flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#D4A62E]" /> 256-bit
              </span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white uppercase tracking-tight mb-2">
              Finalizar Sua Inscrição
            </h3>

            {/* Order Summary Box */}
            <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-[#D4A62E]/30 mb-4 sm:mb-6 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] text-white/60 uppercase font-bold tracking-wider">
                  Plano Selecionado
                </div>
                <div className="font-serif text-sm sm:text-base md:text-lg font-bold text-white uppercase tracking-wide truncate">
                  {selectedPlan.name}
                </div>
                <div className="text-[11px] sm:text-xs text-[#D4A62E] font-medium mt-0.5">
                  ✓ Acesso Imediato
                </div>
              </div>

              <div className="text-right shrink-0">
                {selectedPlan.originalPrice && (
                  <div className="text-xs text-white/40 line-through">
                    {selectedPlan.originalPrice}
                  </div>
                )}
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#D4A62E]">
                  {selectedPlan.price}
                </div>
              </div>
            </div>

            <form onSubmit={handleFinishPurchase} className="space-y-3 sm:space-y-4">
              {/* Personal Info */}
              <div>
                <label className="block text-[10px] sm:text-[11px] font-bold text-[#FAF8F3] uppercase tracking-wider mb-1">
                  Seu Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome"
                  className="w-full px-3.5 py-2.5 sm:py-3 rounded-lg bg-black/50 border border-[#D4A62E]/30 text-white placeholder-white/40 focus:outline-none focus:border-[#D4A62E] transition-colors text-xs sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] sm:text-[11px] font-bold text-[#FAF8F3] uppercase tracking-wider mb-1">
                  E-mail para Receber o Acesso Imediato
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@email.com"
                  className="w-full px-3.5 py-2.5 sm:py-3 rounded-lg bg-black/50 border border-[#D4A62E]/30 text-white placeholder-white/40 focus:outline-none focus:border-[#D4A62E] transition-colors text-xs sm:text-sm"
                />
                <span className="text-[10px] sm:text-[11px] text-white/60 mt-1 block">
                  Enviaremos o link de acesso da plataforma para este e-mail.
                </span>
              </div>

              {/* Payment Methods */}
              <div className="pt-1">
                <label className="block text-[10px] sm:text-[11px] font-bold text-[#FAF8F3] uppercase tracking-wider mb-1.5">
                  Forma de Pagamento
                </label>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`p-2.5 sm:p-3 rounded-lg border flex items-center justify-center gap-1.5 sm:gap-2 font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      paymentMethod === 'pix'
                        ? 'bg-black/80 border-[#D4A62E] text-[#D4A62E] shadow-sm'
                        : 'bg-black/30 border-white/15 text-white/60 hover:border-[#D4A62E]/40'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>PIX Instantâneo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 sm:p-3 rounded-lg border flex items-center justify-center gap-1.5 sm:gap-2 font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-black/80 border-[#D4A62E] text-[#D4A62E] shadow-sm'
                        : 'bg-black/30 border-white/15 text-white/60 hover:border-[#D4A62E]/40'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Cartão de Crédito</span>
                  </button>
                </div>
              </div>

              {/* Payment Instructions Details */}
              {paymentMethod === 'pix' ? (
                <div className="p-3 sm:p-4 rounded-lg bg-black/40 border border-[#D4A62E]/30 text-xs space-y-2">
                  <div className="flex items-center justify-between text-white/80 text-[11px] sm:text-xs">
                    <span>Liberação no PIX: <strong className="text-white">Imediata</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value="00020126580014br.gov.bcb.pix0136metodo-incensos-milenares@alquimia.botanica..."
                      className="flex-1 px-2.5 py-2 rounded-lg bg-black/60 text-white/70 text-[11px] font-mono select-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopyPix}
                      className="px-3 py-2 rounded-lg bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3 sm:p-4 rounded-lg bg-black/40 border border-[#D4A62E]/30 text-xs space-y-2.5">
                  <input
                    type="text"
                    placeholder="Número do Cartão: 0000 0000 0000 0000"
                    className="w-full px-3 py-2.5 rounded-lg bg-black/60 text-white placeholder-white/30 border border-white/10 text-xs outline-none focus:border-[#D4A62E]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full px-3 py-2.5 rounded-lg bg-black/60 text-white placeholder-white/30 border border-white/10 text-xs outline-none focus:border-[#D4A62E]"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="w-full px-3 py-2.5 rounded-lg bg-black/60 text-white placeholder-white/30 border border-white/10 text-xs outline-none focus:border-[#D4A62E]"
                    />
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 sm:py-4 px-6 bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black text-xs sm:text-sm uppercase tracking-widest rounded-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-3 sm:mt-4 shadow-xl"
              >
                <span>Garantir Acesso por {selectedPlan.price}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Guarantee footer */}
            <div className="mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-[10px] sm:text-xs text-white/60">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4A62E] shrink-0" /> Garantia de 7 dias
              </span>
              <span>·</span>
              <span>Reembolso 100% garantido</span>
            </div>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-2 sm:py-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/40 border-2 border-[#D4A62E] flex items-center justify-center mx-auto mb-3 sm:mb-4 text-[#D4A62E]">
              <CheckCircle className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>

            <span className="px-3 py-1 rounded-full bg-black/40 border border-[#D4A62E] text-[#D4A62E] text-[10px] font-bold uppercase tracking-wider">
              Inscrição Confirmada
            </span>

            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white uppercase mt-2.5 mb-1.5">
              Seja Bem-vindo(a) à Alquimia!
            </h3>

            <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto mb-4 sm:mb-6">
              Enviamos todos os dados de acesso imediato, login e o material completo para <strong className="text-[#D4A62E]">{email || 'seu e-mail'}</strong>.
            </p>

            <div className="p-3.5 sm:p-4 rounded-xl bg-white/5 border border-[#D4A62E]/30 text-left space-y-2 text-xs text-white/80 mb-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>Plano:</span>
                <strong className="text-white truncate max-w-[200px]">{selectedPlan.name}</strong>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>Valor:</span>
                <strong className="text-[#D4A62E] font-serif text-base">{selectedPlan.price}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Status:</span>
                <span className="text-[#D4A62E] font-bold">✓ Acesso Liberado</span>
              </div>
            </div>

            <button
              onClick={() => {
                setStep('form');
                onClose();
              }}
              className="w-full sm:w-auto px-8 py-3 bg-[#D4A62E] hover:bg-[#B88D22] text-[#0D1F14] font-black uppercase tracking-wider text-xs rounded-lg transition-colors cursor-pointer"
            >
              Concluir & Ir Para a Área de Membros
            </button>
          </div>
        )}

      </div>
    </div>
  );
};


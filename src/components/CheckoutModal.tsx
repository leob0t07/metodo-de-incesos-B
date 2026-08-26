import React, { useState } from 'react';
import { X, ShieldCheck, Check, Sparkles, Lock, ArrowRight, Star, QrCode, CreditCard, CheckCircle2 } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: 'essencial' | 'completo';
  onSwitchPlan: (plan: 'essencial' | 'completo') => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  plan,
  onSwitchPlan
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const isCompleto = plan === 'completo';
  const price = isCompleto ? 'R$ 27,99' : 'R$ 19,99';

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-[#0D2E1E]/10 my-8 text-[#0D2E1E]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4F8F5] text-[#476B55] hover:text-[#0D2E1E] flex items-center justify-center border border-[#0D2E1E]/10 cursor-pointer transition-colors shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSuccess ? (
          <div>
            {/* Modal Header */}
            <div className="text-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8860B] bg-[#FFF9E6] px-3 py-1 rounded-full border border-[#D4AF37]/40 inline-flex items-center gap-1.5 mb-2">
                <Lock className="w-3 h-3 text-[#B8860B]" />
                Checkout 100% Seguro
              </span>
              <h3 className="font-serif italic text-2xl font-bold text-[#0D2E1E]">
                Finalizar Inscrição no Método
              </h3>
              <p className="text-xs text-[#476B55] mt-1 font-normal">
                Acesso imediato enviado para o seu e-mail após a confirmação.
              </p>
            </div>

            {/* Plan Switcher */}
            <div className="grid grid-cols-2 gap-2 bg-[#F4F8F5] p-1.5 rounded-full border border-[#0D2E1E]/10 mb-5 text-xs">
              <button
                type="button"
                onClick={() => onSwitchPlan('essencial')}
                className={`py-2 px-3 rounded-full font-bold transition-all cursor-pointer text-xs uppercase tracking-wider ${
                  !isCompleto
                    ? 'bg-[#EBF5EE] text-[#0D2E1E] border border-[#059669]/30 shadow-xs'
                    : 'text-[#476B55] hover:text-[#0D2E1E]'
                }`}
              >
                🌿 Essencial (R$ 19,99)
              </button>

              <button
                type="button"
                onClick={() => onSwitchPlan('completo')}
                className={`py-2 px-3 rounded-full font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-xs uppercase tracking-wider ${
                  isCompleto
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] text-[#0A120E] shadow-xs'
                    : 'text-[#476B55] hover:text-[#0D2E1E]'
                }`}
              >
                <Star className="w-3 h-3 fill-[#0A120E]" />
                Completo (R$ 27,99)
              </button>
            </div>

            {/* Selected Package Summary Box */}
            <div className="bg-gradient-to-br from-[#0D2E1E] to-[#14422B] rounded-[22px] p-4.5 text-white mb-5 border border-[#D4AF37]/30 shadow-md">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D4AF37]/20">
                <div>
                  <span className="text-[10px] text-[#F5CF68] font-bold uppercase tracking-wider block">
                    {isCompleto ? 'PACOTE COMPLETO + BÔNUS' : 'PACOTE ESSENCIAL'}
                  </span>
                  <span className="font-serif italic text-lg font-bold text-white">
                    Método Incensos Milenares
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-serif italic font-bold text-[#F5CF68]">{price}</span>
                  <span className="text-[9px] text-white/70 block uppercase tracking-wider">Pagamento Único</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-white/90 font-normal">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#00E676] shrink-0" />
                  <span>Método Base de Alquimia Botânica 100% Pura</span>
                </div>
                {isCompleto && (
                  <>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#00E676] shrink-0" />
                      <span>Biblioteca com +200 Fórmulas Balanceadas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#00E676] shrink-0" />
                      <span>Caderno de Testes de Laboratório (Ficha de Ponto)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#00E676] shrink-0" />
                      <span>Kit Empreenda com Incensos (Tags e Precificação)</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleCheckoutSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#0D2E1E] mb-1">
                  Seu Nome Completo:
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Maria Santos"
                  className="w-full px-3.5 py-2.5 rounded-[14px] border border-[#0D2E1E]/15 focus:outline-hidden focus:border-[#059669] text-xs sm:text-sm text-[#0D2E1E] bg-[#FAFCFA] placeholder:text-[#476B55]/40"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D2E1E] mb-1">
                  Seu Melhor E-mail (Para receber os manuais):
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@email.com"
                  className="w-full px-3.5 py-2.5 rounded-[14px] border border-[#0D2E1E]/15 focus:outline-hidden focus:border-[#059669] text-xs sm:text-sm text-[#0D2E1E] bg-[#FAFCFA] placeholder:text-[#476B55]/40"
                />
              </div>

              {/* Payment Selector */}
              <div>
                <label className="block text-xs font-bold text-[#0D2E1E] mb-1.5">
                  Forma de Pagamento:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`py-2.5 px-3 rounded-full border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      paymentMethod === 'pix'
                        ? 'border-[#059669] bg-[#EBF5EE] text-[#059669] shadow-xs'
                        : 'border-[#0D2E1E]/15 bg-[#FAFCFA] text-[#476B55]'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5 text-[#059669]" />
                    <span>PIX (Acesso Imediato)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 rounded-full border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#059669] bg-[#EBF5EE] text-[#059669] shadow-xs'
                        : 'border-[#0D2E1E]/15 bg-[#FAFCFA] text-[#476B55]'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Cartão de Crédito</span>
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] hover:from-[#F5CF68] hover:to-[#D4AF37] text-[#0A120E] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider mt-2"
              >
                {loading ? (
                  <span>Processando com Segurança...</span>
                ) : (
                  <>
                    <span>GARANTIR MEU ACESSO POR {price}</span>
                    <span>➔</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#476B55] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                <span>Garantia incondicional de 7 dias com devolução integral</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-[#EBF5EE] text-[#059669] border border-[#059669]/30 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#0D2E1E] mb-2">
              Parabéns, Alquimista!
            </h3>

            <p className="text-xs sm:text-sm text-[#476B55] mb-4">
              Seu acesso ao <strong>{isCompleto ? 'Pacote Completo com +200 Fórmulas' : 'Pacote Essencial'}</strong> foi registrado com sucesso.
            </p>

            <div className="bg-[#FAFCFA] rounded-[20px] p-4 border border-[#0D2E1E]/10 text-xs text-[#476B55] mb-6 text-left space-y-2">
              <p className="font-bold text-[#0D2E1E]">Próximos passos:</p>
              <p>1. Enviamos os links de download e acesso para <strong>{email}</strong>.</p>
              <p>2. Baixe o Caderno de Fórmulas e a Ficha de Testes.</p>
              <p>3. Separe suas primeiras ervas da cozinha e faça sua primeira queima.</p>
            </div>

            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5CF68] to-[#D4AF37] text-[#0A120E] font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Concluir & Acessar Material
            </button>
          </div>
        )}

      </div>
    </div>
  );
};



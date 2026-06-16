import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormField } from '../components/FormField';
import { SectionHeading } from '../components/SectionHeading';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { CheckoutAddress, PaymentMethod } from '../types';
import { calculatePaymentTotal, formatCurrency, paymentLabel } from '../utils/payment';

type CheckoutForm = CheckoutAddress & {
  fullName: string;
  email: string;
};

export function CheckoutPage() {
  const { user, isAuthenticated } = useAuth();
  const { items, subtotal, shipping, clearCart } = useCart();
  const { createOrder } = useOrders();
  const navigate = useNavigate();
  const location = useLocation();
  const [success, setSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>((location.state as { paymentMethod?: PaymentMethod } | null)?.paymentMethod ?? 'pix');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CheckoutForm>({
    defaultValues: {
      fullName: user?.name ?? '',
      email: user?.email ?? '',
      street: '',
      number: '',
      neighborhood: '',
      city: '',
      state: '',
      zipCode: '',
      complement: '',
    },
  });

  const paymentTotals = useMemo(() => calculatePaymentTotal(subtotal, shipping, paymentMethod), [paymentMethod, shipping, subtotal]);

    if (!isAuthenticated) {
      return (
        <div className="section-shell grid min-h-[calc(100vh-160px)] place-items-center py-10 text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="neon-card max-w-xl rounded-[34px] p-8">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-neon to-neon2 text-black">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h1 className="neon-title text-3xl font-semibold">Entre para finalizar</h1>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Você pode navegar por toda a loja sem conta, mas a compra só é liberada após login.
            </p>
            <button onClick={() => navigate('/login', { state: { from: '/checkout' } })} className="mt-6 inline-flex min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe">
              Fazer login
            </button>
          </motion.div>
        </div>
      );
    }

  const onSubmit = handleSubmit(async (data) => {
    createOrder({
      customerName: data.fullName,
      customerEmail: data.email,
      paymentMethod,
      installmentCount: paymentMethod === 'cartao' ? 12 : 1,
      discount: paymentTotals.discount,
      address: {
        street: data.street,
        number: data.number,
        neighborhood: data.neighborhood,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        complement: data.complement,
      },
      items,
      subtotal,
      shipping,
      total: paymentTotals.total,
    });

    clearCart();
    setSuccess(true);
  });

  if (items.length === 0 && !success) {
    navigate('/carrinho', { replace: true });
    return null;
  }

  if (success) {
    return (
      <div className="section-shell grid min-h-[calc(100vh-160px)] place-items-center py-10 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} className="neon-card max-w-xl rounded-[34px] p-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-neon to-neonHover text-black">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="neon-title text-3xl font-semibold">Pedido confirmado</h1>
          <p className="mt-4 text-sm leading-7 text-white/70">
            Seu pedido foi registrado com sucesso. A NT CELL vai seguir com a confirmação do pagamento e o contato final.
          </p>
          <button onClick={() => navigate('/')} className="mt-6 inline-flex min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe">
            Voltar para a home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="section-shell space-y-10 py-10">
      <SectionHeading eyebrow="Checkout" title="Finalize a compra" description="Endereço de entrega, pagamento escolhido e resumo final do pedido." />

      <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
        <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} onSubmit={onSubmit} className="neon-card space-y-5 rounded-[34px] p-6 md:p-8">
          <div>
            <p className="mb-3 text-sm text-white/60">Pagamento</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {(['pix', 'cartao', 'boleto'] as PaymentMethod[]).map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`min-h-12 rounded-2xl border px-4 py-3 text-left text-sm transition touch-safe ${
                    paymentMethod === method ? 'border-neon bg-neon/10 text-neon' : 'border-cyan-400/20 bg-black/30 text-white/75'
                  }`}
                >
                  {paymentLabel(method)}
                </button>
              ))}
            </div>
          </div>

          <FormField label="Nome completo" registration={register('fullName', { required: 'Informe seu nome.' })} error={errors.fullName} />
          <FormField label="E-mail" type="email" registration={register('email', { required: 'Informe seu e-mail.' })} error={errors.email} />
          <FormField label="Rua" registration={register('street', { required: 'Informe a rua.' })} error={errors.street} />

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Número" registration={register('number', { required: 'Informe o número.' })} error={errors.number} />
            <FormField label="CEP" registration={register('zipCode', { required: 'Informe o CEP.' })} error={errors.zipCode} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Bairro" registration={register('neighborhood', { required: 'Informe o bairro.' })} error={errors.neighborhood} />
            <FormField label="Cidade" registration={register('city', { required: 'Informe a cidade.' })} error={errors.city} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Estado" registration={register('state', { required: 'Informe o estado.' })} error={errors.state} />
            <FormField label="Complemento" registration={register('complement')} error={errors.complement} />
          </div>

          {paymentMethod === 'cartao' ? (
            <div className="rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/70">
              Cartão com até 12x sem juros. A conferência do pagamento será simulada após a confirmação.
            </div>
          ) : null}

          {paymentMethod === 'pix' ? (
            <div className="rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-200">
              PIX com 5% de desconto e QR Code simulado disponível no resumo.
            </div>
          ) : null}

          {paymentMethod === 'boleto' ? (
            <div className="rounded-[24px] border border-white/10 bg-black/30 p-4 text-sm text-white/70">
              Boleto bancário com código de barras fake será gerado ao confirmar.
            </div>
          ) : null}

          <div className="flex items-center gap-3 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/75">
            <ShieldCheck className="h-4 w-4 text-neon" /> Seus dados seguem apenas no localStorage até o back-end real entrar.
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.98 }}
            className="w-full min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe disabled:opacity-60"
          >
            Finalizar compra
          </motion.button>
        </motion.form>

        <aside className="space-y-5">
          <div className="neon-card rounded-[34px] p-6">
            <h3 className="neon-title text-xl font-semibold">Resumo final</h3>
            <div className="mt-5 space-y-4 text-sm text-white/70">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                  <div>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-white/50">
                      {item.quantity}x • {item.selectedColor} • {item.selectedStorage}
                    </p>
                  </div>
                  <span className="text-neon">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/75">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Desconto</span>
                <span>- {formatCurrency(paymentTotals.discount)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Frete</span>
                <span>{shipping === 0 ? 'Grátis' : formatCurrency(shipping)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base text-white">
                <span>Total</span>
                <span className="text-neon">{formatCurrency(paymentTotals.total)}</span>
              </div>
            </div>

            {paymentMethod === 'pix' ? (
              <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-[#0b0b0b] p-4">
                <p className="mb-3 text-sm font-medium text-white/70">QR Code simulado</p>
                <div className="grid grid-cols-8 gap-1 rounded-2xl bg-white p-3">
                  {Array.from({ length: 64 }).map((_, index) => (
                    <span key={index} className={`aspect-square rounded-[2px] ${index % 3 === 0 ? 'bg-black' : 'bg-cyan-300'}`} />
                  ))}
                </div>
              </div>
            ) : null}

            {paymentMethod === 'cartao' ? (
              <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-[#0b0b0b] p-4 text-sm text-white/70">
                Parcelamento em 12x de {formatCurrency(paymentTotals.total / 12)}
              </div>
            ) : null}

            {paymentMethod === 'boleto' ? (
              <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-[#0b0b0b] p-4 text-sm text-white/70">
                <div className="mb-3 h-6 rounded bg-gradient-to-r from-white via-cyan-300 to-white" />
                34191.79001 01043.510047 91020.150008 8 93660000010000
              </div>
            ) : null}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="neon-card rounded-[24px] p-4 text-sm text-white/75">
              <ShieldCheck className="mb-2 h-5 w-5 text-neon" /> Compra segura
            </div>
            <div className="neon-card rounded-[24px] p-4 text-sm text-white/75">
              <CheckCircle2 className="mb-2 h-5 w-5 text-neon" /> Pagamento protegido
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

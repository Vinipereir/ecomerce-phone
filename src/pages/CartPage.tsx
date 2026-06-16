import { Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { useAuth } from '../context/AuthContext';
import { paymentMethods } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { calculateInstallmentAmount, calculatePaymentTotal, formatCurrency } from '../utils/payment';

export function CartPage() {
  const navigate = useNavigate();
  const { items, subtotal, shipping, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao' | 'boleto'>('pix');
  const paymentInfo = useMemo(() => calculatePaymentTotal(subtotal, shipping, paymentMethod), [paymentMethod, shipping, subtotal]);
  const installment = calculateInstallmentAmount(paymentInfo.total, 12);

  return (
    <div className="section-shell space-y-8 py-10">
      <SectionHeading eyebrow="Carrinho" title="Resumo do pedido" description="Pagamento, frete e total calculados no front-end com visual neon." />

      {items.length === 0 ? (
        <div className="neon-card rounded-[30px] p-10 text-center">
          <p className="text-lg font-semibold">Seu carrinho está vazio</p>
          <button onClick={() => navigate('/loja')} className="mt-6 inline-flex min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe">
            Ver produtos
          </button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="neon-card flex flex-col gap-4 rounded-[26px] p-4 sm:flex-row sm:items-center">
                <img src={item.image} alt={item.name} className="h-28 w-full rounded-2xl object-cover sm:w-28" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-white/55">
                    {item.selectedColor} · {item.selectedStorage}
                  </p>
                  <p className="mt-2 text-neon">{formatCurrency(item.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="min-h-12 rounded-full border border-cyan-400/20 p-2 touch-safe">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center">{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="min-h-12 rounded-full border border-cyan-400/20 p-2 touch-safe">
                    <Plus className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => removeFromCart(item.id)} className="min-h-12 rounded-full border border-red-400/30 p-2 text-red-300 touch-safe">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-5">
            <div className="neon-card rounded-[30px] p-6">
              <h3 className="neon-title text-xl font-semibold">Forma de pagamento</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`min-h-12 rounded-2xl border p-3 text-left text-sm transition touch-safe ${
                      paymentMethod === method.id ? 'border-neon bg-neon/10 text-neon' : 'border-cyan-400/20 bg-black/30 text-white/75'
                    }`}
                  >
                    <p className="font-semibold">{method.label}</p>
                    <p className="text-xs text-white/55">{method.description}</p>
                  </button>
                ))}
              </div>

              {paymentMethod === 'pix' ? (
                <div className="mt-5 rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                  PIX com 5% de desconto ativo.
                  <div className="mt-4 grid grid-cols-8 gap-1 rounded-2xl bg-white p-3">
                    {Array.from({ length: 64 }).map((_, index) => (
                      <span key={index} className={`aspect-square rounded-[2px] ${index % 3 === 0 ? 'bg-black' : 'bg-cyan-300'}`} />
                    ))}
                  </div>
                </div>
              ) : null}

              {paymentMethod === 'cartao' ? (
                <div className="mt-5 space-y-3 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/75">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input placeholder="Número do cartão" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
                    <input placeholder="Nome no cartão" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
                    <input placeholder="Validade" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
                    <input placeholder="CVV" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
                  </div>
                  <p className="text-white/60">12x de {formatCurrency(installment)}</p>
                </div>
              ) : null}

              {paymentMethod === 'boleto' ? (
                <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/75">
                  <div className="mb-3 h-6 rounded bg-gradient-to-r from-white via-cyan-300 to-white" />
                  34191.79001 01043.510047 91020.150008 8 93660000010000
                  <button type="button" className="mt-4 inline-flex min-h-12 rounded-full border border-neon/35 bg-neon/10 px-4 py-2 font-semibold text-neon touch-safe">
                    Gerar boleto simulado
                  </button>
                </div>
              ) : null}

              <div className="mt-5 space-y-3 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/75">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Desconto</span>
                  <span>- {formatCurrency(paymentInfo.discount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Frete</span>
                  <span>{shipping === 0 ? 'Grátis' : formatCurrency(shipping)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base text-white">
                  <span>Total</span>
                  <span className="text-neon">{formatCurrency(paymentInfo.total)}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 text-sm text-white/75">
                <ShieldCheck className="h-4 w-4 text-neon" /> Pagamento seguro e dados apenas em localStorage por enquanto.
              </div>

              {!isAuthenticated ? (
                <div className="mt-5 rounded-[24px] border border-neon/20 bg-neon/10 p-4 text-sm text-white/75">
                  Você pode ver o carrinho, mas precisa entrar para finalizar a compra.
                </div>
              ) : null}

              <button
                type="button"
                onClick={() =>
                  isAuthenticated
                    ? navigate('/checkout', { state: { paymentMethod } })
                    : navigate('/login', { state: { from: '/checkout' } })
                }
                className="mt-5 w-full min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe"
              >
                {isAuthenticated ? 'Finalizar compra' : 'Entrar para comprar'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

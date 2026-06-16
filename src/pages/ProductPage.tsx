import { motion } from 'framer-motion';
import { CheckCircle2, CreditCard, MessageCircle, QrCode, ShieldCheck, ShoppingCart } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { Stars } from '../components/Stars';
import { useAuth } from '../context/AuthContext';
import { paymentMethods, reviewSeed, socialLinks } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import type { Review } from '../types';
import { calculateInstallmentAmount, calculatePaymentTotal, formatCurrency, paymentLabel } from '../utils/payment';

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getProductBySlug } = useProducts();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? 'Padrão');
  const [selectedStorage, setSelectedStorage] = useState(product?.storageOptions[0] ?? 'Padrão');
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState<'pix' | 'cartao' | 'boleto'>(product?.acceptedPayments[0] ?? 'cartao');

  const reviews = useMemo<Review[]>(() => reviewSeed, []);

  useEffect(() => {
    if (!product) {
      return;
    }

    setSelectedColor(product.colors[0] ?? 'Padrão');
    setSelectedStorage(product.storageOptions[0] ?? 'Padrão');
    setSelectedImage(0);
    setSelectedPayment(product.acceptedPayments[0] ?? 'cartao');
  }, [product]);

  if (!product) {
    return (
      <div className="section-shell py-16 text-center">
        <h1 className="neon-title text-3xl font-semibold">Produto não encontrado</h1>
        <Link to="/loja" className="mt-6 inline-flex min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  const activeProduct = product;
  const paymentInfo = calculatePaymentTotal(product.price, 0, selectedPayment);
  const cardInstallment = calculateInstallmentAmount(paymentInfo.total, 12);

  function handleQuickBuy() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }

    addToCart(activeProduct, { color: selectedColor, storage: selectedStorage });
    navigate('/checkout', { state: { paymentMethod: selectedPayment } });
  }

  return (
    <div className="section-shell space-y-12 py-10">
      <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-[1fr,0.24fr]">
            <div className="order-2 hidden gap-3 lg:flex lg:flex-col">
              {product.images.map((image, index) => (
                <button key={image} type="button" onClick={() => setSelectedImage(index)} className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#111111]">
                  <img src={image} alt={`${product.name} imagem ${index + 1}`} className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>

            <div className="order-1">
              <div className="hidden lg:block">
                <motion.div className="overflow-hidden rounded-[32px] border border-cyan-400/20 bg-[#111111] shadow-card">
                  <img src={product.images[selectedImage]} alt={product.name} className="aspect-[4/3] w-full object-cover" />
                </motion.div>
              </div>

              <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:hidden">
                {product.images.map((image, index) => (
                  <button key={image} type="button" onClick={() => setSelectedImage(index)} className="min-w-[82%] snap-center overflow-hidden rounded-[28px] border border-cyan-400/20 bg-[#111111]">
                    <img src={image} alt={`${product.name} imagem ${index + 1}`} className="aspect-[4/3] w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:hidden">
            {product.images.map((image, index) => (
              <button key={image} type="button" onClick={() => setSelectedImage(index)} className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#111111]">
                <img src={image} alt={`${product.name} miniatura ${index + 1}`} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 rounded-[32px] border border-cyan-400/20 bg-[#111111] p-5 shadow-card md:p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-neon">{product.category}</p>
            <h1 className="neon-title mt-3 text-3xl font-semibold text-white md:text-4xl">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/65">
              <Stars value={product.rating} />
              <span>{product.reviewCount} avaliações</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-white/70">{product.condition.toUpperCase()}</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-white/70">Estoque {product.stock}</span>
            </div>
            <p className="mt-4 text-4xl font-semibold text-neon">{formatCurrency(product.price)}</p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/70">{product.description}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature} className="neon-card rounded-2xl px-4 py-3 text-sm text-white/75">
                {feature}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm text-white/60">Cor</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`min-h-12 rounded-full border px-4 py-2 text-sm transition touch-safe ${
                      selectedColor === color ? 'border-neon bg-neon text-black' : 'border-cyan-400/20 bg-black/30 text-white/75'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm text-white/60">Armazenamento</p>
              <div className="flex flex-wrap gap-2">
                {product.storageOptions.map((storage) => (
                  <button
                    key={storage}
                    type="button"
                    onClick={() => setSelectedStorage(storage)}
                    className={`min-h-12 rounded-full border px-4 py-2 text-sm transition touch-safe ${
                      selectedStorage === storage ? 'border-neon bg-neon text-black' : 'border-cyan-400/20 bg-black/30 text-white/75'
                    }`}
                  >
                    {storage}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm text-white/60">Forma de pagamento</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentMethods
                .filter((method) => product.acceptedPayments.includes(method.id))
                .map((method: (typeof paymentMethods)[number]) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedPayment(method.id)}
                    className={`min-h-12 rounded-2xl border p-4 text-left text-sm transition touch-safe ${
                      selectedPayment === method.id ? 'border-neon bg-neon/10 shadow-glow' : 'border-cyan-400/15 bg-white/5'
                    }`}
                  >
                    <div className={`mb-2 h-1.5 w-20 rounded-full bg-gradient-to-r ${method.accent}`} />
                    <p className="font-semibold text-white">{method.label}</p>
                    <p className="text-xs text-white/60">{method.description}</p>
                  </button>
                ))}
            </div>
          </div>

          <div className="grid gap-3 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4 sm:grid-cols-3">
            <div className="flex items-center gap-3 text-sm text-white/75">
              <ShieldCheck className="h-4 w-4 text-neon" /> Segurança nas compras
            </div>
            <div className="flex items-center gap-3 text-sm text-white/75">
              <CreditCard className="h-4 w-4 text-neon" /> Até 12x sem juros
            </div>
            <div className="flex items-center gap-3 text-sm text-white/75">
              <QrCode className="h-4 w-4 text-neon" /> PIX com 5% OFF
            </div>
          </div>

          <div className="rounded-[24px] border border-cyan-400/20 bg-[#0b0b0b] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-white/60">Total no método escolhido</p>
                <p className="text-2xl font-semibold text-neon">{formatCurrency(paymentInfo.total)}</p>
              </div>
              {selectedPayment === 'cartao' ? (
                <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/75">
                  12x de {formatCurrency(cardInstallment)}
                </div>
              ) : null}
              {selectedPayment === 'pix' ? (
                <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
                  {formatCurrency(paymentInfo.discount)} de desconto
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleQuickBuy}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon to-neon2 px-6 py-3 font-semibold text-black touch-safe"
            >
              {isAuthenticated ? 'Comprar agora' : 'Entrar para comprar'}
            </button>
            <button
              type="button"
              onClick={() => addToCart(activeProduct, { color: selectedColor, storage: selectedStorage })}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-neon/35 bg-neon/10 px-6 py-3 font-semibold text-neon touch-safe"
            >
              <ShoppingCart className="h-4 w-4" /> Adicionar ao carrinho
            </button>
          </div>

          <a
            href={`${socialLinks.whatsapp}?text=${encodeURIComponent(`Olá! Tenho interesse no ${product.name}`)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white touch-safe"
          >
            <MessageCircle className="h-4 w-4" /> Quero encomendar - falar no WhatsApp
          </a>

          <div className="rounded-[24px] border border-cyan-400/20 bg-black/30 p-4">
            <div className="flex items-center gap-2 text-neon">
              <CheckCircle2 className="h-4 w-4" /> Garantia e suporte da NT CELL
            </div>
            <p className="mt-2 text-sm leading-7 text-white/60">
              Pronto para integração futura com API real de pagamentos, estoque e pedidos.
            </p>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <SectionHeading eyebrow="Especificações" title="Tabela técnica completa" />
        <div className="overflow-hidden rounded-[30px] border border-cyan-400/20 bg-[#111111]">
          <table className="w-full text-left text-sm">
            <tbody>
              {[
                ['Tela', product.specs.screen],
                ['Processador', product.specs.processor],
                ['Câmera', product.specs.camera],
                ['Bateria', product.specs.battery],
                ['RAM', product.specs.ram],
                ['Sistema operacional', product.specs.os],
              ].map(([label, value]) => (
                <tr key={label} className="border-t border-white/10 first:border-t-0">
                  <th className="px-5 py-4 font-medium text-white/75">{label}</th>
                  <td className="px-5 py-4 text-white/60">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="Avaliações" title="Feedback de clientes" />
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review: Review) => (
            <div key={review.id} className="neon-card rounded-[24px] p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{review.author}</p>
                <Stars value={review.rating} />
              </div>
              <p className="mt-4 text-sm leading-7 text-white/65">{review.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

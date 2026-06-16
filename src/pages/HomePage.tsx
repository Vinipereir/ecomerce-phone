import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Headphones, Smartphone, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsSeed, serviceSteps, socialLinks } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';

const categories = [
  { label: 'iPhones', icon: Smartphone },
  { label: 'Androids', icon: Smartphone },
  { label: 'Acessórios', icon: Headphones },
  { label: 'Assistência Técnica', icon: Wrench },
];

export function HomePage() {
  const featured = productsSeed.filter((product) => product.featured);

  return (
    <div className="space-y-20 pb-16">
      <section className="section-shell pt-8 sm:pt-14">
        <div className="tech-grid grid items-center gap-12 rounded-[36px] border border-cyan-400/20 bg-hero-grid px-6 py-10 shadow-glow lg:grid-cols-[1.12fr,0.88fr] lg:px-12 lg:py-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-neon neon-ring">
              NT CELL
            </div>
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.45em] text-white/45">iPhones, acessórios e assistência técnica</p>
              <h1 className="neon-title max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                O e-commerce <span className="text-neon">premium</span> para iPhone, acessórios e assistência técnica.
              </h1>
              <p className="max-w-xl text-base leading-8 text-white/65 sm:text-lg">
                Curadoria neon, navegação mobile-first e um fluxo visual pensado para conversão no celular.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/loja"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon to-neon2 px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] touch-safe"
              >
                Ver ofertas <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/assistencia"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-neon/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-neon hover:bg-neon/10 hover:text-neon touch-safe"
              >
                Solicitar assistência
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {['Entrega rápida', 'Pix e cartão', 'Atendimento WhatsApp'].map((item) => (
                <div key={item} className="neon-card rounded-2xl px-4 py-3 text-sm text-white/70">
                  <BadgeCheck className="mb-2 h-4 w-4 text-neon" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="relative">
            <div className="absolute -inset-6 rounded-[40px] bg-neon/10 blur-3xl" />
            <img
              src={productsSeed[0].images[0]}
              alt="iPhone destaque"
              className="relative mx-auto w-full max-w-md rounded-[34px] border border-cyan-400/20 object-cover shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      <section className="section-shell space-y-8">
        <SectionHeading
          eyebrow="Categorias"
          title="Acesso rápido ao que mais vende"
          description="Cards grandes e legíveis no celular com acesso direto aos produtos e serviços." 
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.label} className="neon-card rounded-[28px] p-6 transition hover:-translate-y-1">
                <Icon className="mb-5 h-8 w-8 text-neon" />
                <h3 className="text-lg font-semibold">{category.label}</h3>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-shell space-y-8">
        <SectionHeading
          eyebrow="Produtos em destaque"
          title="Seleção premium da NT CELL"
          description="Cards neon com preço em destaque e navegação rápida para os detalhes." 
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-8 rounded-[32px] border border-cyan-400/20 bg-[#111111] p-6 md:grid-cols-[0.9fr,1.1fr] md:p-10">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Assistência técnica"
              title="Traga seu celular e saia com ele renovado"
              description="Processo simples, visual e confiável para conserto e orçamento."
            />
            <div className="grid gap-3">
              {serviceSteps.map((step, index) => (
                <div key={step} className="neon-card flex items-center gap-4 rounded-2xl px-4 py-3 text-sm text-white/75">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neon text-sm font-bold text-black">
                    {index + 1}
                  </span>
                  {step}
                </div>
              ))}
            </div>
          </div>
          <div className="grid place-items-center rounded-[28px] border border-neon/20 bg-gradient-to-br from-neon/10 to-transparent p-8 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-neon">WhatsApp orçamento</p>
            <h3 className="mt-4 text-3xl font-semibold">Fale agora com a assistência</h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
              Envie modelo, problema e fotos para receber uma análise rápida e personalizada.
            </p>
            <a
              href={`${socialLinks.whatsapp}?text=${encodeURIComponent('Olá, preciso de orçamento para assistência técnica.')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-neon to-neonHover px-6 py-3 text-sm font-semibold text-black touch-safe"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
